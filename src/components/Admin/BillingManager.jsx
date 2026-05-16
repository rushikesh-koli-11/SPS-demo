import { useMemo, useState } from 'react';
import { formatDate, formatINR } from '../../utils/helpers';

const purposeOptions = [
  'Marriage',
  'Pre-Wedding',
  'Reception',
  'Maternity',
  'Baby Shoot',
  'Corporate Event',
  'Album Printing',
  'Video Editing',
];

const getStatusFromAmounts = (paid, total, deliveryDate, isDelivered) => {
  const today = new Date().toISOString().slice(0, 10);
  if (isDelivered) return 'Delivered';
  if (paid >= total) return 'Paid';
  if (paid > 0) return 'Partially Paid';
  if (deliveryDate && deliveryDate < today) return 'Overdue';
  return 'Pending';
};

const createEmptyLine = () => ({ description: '', unitPrice: '', quantity: 1 });

const BillingManager = ({ bills, setBills }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [customPurpose, setCustomPurpose] = useState('');
  const [paymentDrafts, setPaymentDrafts] = useState({});

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    eventType: 'General',
    marriageDate: '',
    assignedPhotographers: '',
    billingDate: new Date().toISOString().slice(0, 10),
    deliveryDate: '',
    paymentMethod: 'Cash',
    advanceAmount: '',
    paidAmount: '',
    discount: '0',
    taxPercent: '0',
    status: 'Pending',
    notes: '',
    purposes: [],
    lineItems: [createEmptyLine()],
  });

  const selectedPurposes = useMemo(() => {
    const built = [...form.purposes];
    if (customPurpose.trim()) built.push(customPurpose.trim());
    return built;
  }, [form.purposes, customPurpose]);

  const subtotal = useMemo(
    () =>
      form.lineItems.reduce((sum, item) => {
        const unitPrice = Number(item.unitPrice) || 0;
        const quantity = Number(item.quantity) || 0;
        return sum + unitPrice * quantity;
      }, 0),
    [form.lineItems]
  );

  const totalAmount = useMemo(() => {
    const discount = Number(form.discount) || 0;
    const taxPercent = Number(form.taxPercent) || 0;
    const taxable = Math.max(subtotal - discount, 0);
    const taxValue = (taxable * taxPercent) / 100;
    return Math.round(taxable + taxValue);
  }, [form.discount, form.taxPercent, subtotal]);

  const filteredBills = useMemo(() => {
    return bills.filter((bill) => {
      const matchesSearch = bill.customerName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'All' || bill.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [bills, search, statusFilter]);

  const revenueStats = useMemo(() => {
    return filteredBills.reduce(
      (acc, bill) => {
        acc.total += Number(bill.totalAmount) || 0;
        acc.received += Number(bill.paidAmount) || 0;
        acc.balance += Number(bill.balanceAmount) || 0;
        return acc;
      },
      { total: 0, received: 0, balance: 0 }
    );
  }, [filteredBills]);

  const togglePurpose = (value) => {
    setForm((prev) => {
      const exists = prev.purposes.includes(value);
      return {
        ...prev,
        purposes: exists
          ? prev.purposes.filter((item) => item !== value)
          : [...prev.purposes, value],
      };
    });
  };

  const updateLineItem = (index, key, value) => {
    setForm((prev) => {
      const lineItems = [...prev.lineItems];
      lineItems[index] = { ...lineItems[index], [key]: value };
      return { ...prev, lineItems };
    });
  };

  const addLineItem = () => {
    setForm((prev) => ({ ...prev, lineItems: [...prev.lineItems, createEmptyLine()] }));
  };

  const removeLineItem = (index) => {
    setForm((prev) => {
      if (prev.lineItems.length === 1) return prev;
      return {
        ...prev,
        lineItems: prev.lineItems.filter((_, itemIndex) => itemIndex !== index),
      };
    });
  };

  const submitBill = (event) => {
    event.preventDefault();

    const validLineItems = form.lineItems.filter(
      (item) => item.description.trim() && Number(item.unitPrice) > 0 && Number(item.quantity) > 0
    );

    if (!form.customerName.trim() || !form.deliveryDate || validLineItems.length === 0) {
      return;
    }

    const advanceAmount = Number(form.advanceAmount) || 0;
    const paidInput = Number(form.paidAmount) || 0;
    const paidAmount = Math.max(advanceAmount, paidInput);
    const balanceAmount = Math.max(totalAmount - paidAmount, 0);
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`;
    const photographers = form.assignedPhotographers
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);

    const autoStatus = getStatusFromAmounts(paidAmount, totalAmount, form.deliveryDate, false);

    const payload = {
      id: `bill-${Date.now()}`,
      invoiceNumber,
      billingDate: form.billingDate,
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      purposes: selectedPurposes.length ? selectedPurposes : ['General Shoot'],
      eventType: form.eventType,
      marriageDate: form.eventType === 'Marriage' ? form.marriageDate : '',
      assignedPhotographers: photographers,
      lineItems: validLineItems.map((item) => ({
        description: item.description.trim(),
        unitPrice: Number(item.unitPrice),
        quantity: Number(item.quantity),
      })),
      discount: Number(form.discount) || 0,
      taxPercent: Number(form.taxPercent) || 0,
      subtotal,
      totalAmount,
      paymentMethod: form.paymentMethod,
      advanceAmount,
      paidAmount,
      balanceAmount,
      deliveryDate: form.deliveryDate,
      status: form.status === 'Pending' ? autoStatus : form.status,
      notes: form.notes.trim(),
    };

    setBills((prev) => [payload, ...prev]);
    setForm({
      customerName: '',
      customerPhone: '',
      eventType: 'General',
      marriageDate: '',
      assignedPhotographers: '',
      billingDate: new Date().toISOString().slice(0, 10),
      deliveryDate: '',
      paymentMethod: 'Cash',
      advanceAmount: '',
      paidAmount: '',
      discount: '0',
      taxPercent: '0',
      status: 'Pending',
      notes: '',
      purposes: [],
      lineItems: [createEmptyLine()],
    });
    setCustomPurpose('');
  };

  const recordPayment = (billId) => {
    const amount = Number(paymentDrafts[billId]) || 0;
    if (amount <= 0) return;

    setBills((prev) =>
      prev.map((bill) => {
        if (bill.id !== billId) return bill;
        const paidAmount = Math.min((bill.paidAmount || 0) + amount, bill.totalAmount || 0);
        const balanceAmount = Math.max((bill.totalAmount || 0) - paidAmount, 0);
        return {
          ...bill,
          paidAmount,
          balanceAmount,
          status: getStatusFromAmounts(
            paidAmount,
            bill.totalAmount || 0,
            bill.deliveryDate,
            bill.status === 'Delivered'
          ),
        };
      })
    );

    setPaymentDrafts((prev) => ({ ...prev, [billId]: '' }));
  };

  const updateBillStatus = (billId, nextStatus) => {
    setBills((prev) =>
      prev.map((bill) =>
        bill.id === billId
          ? {
              ...bill,
              status: nextStatus,
            }
          : bill
      )
    );
  };

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Billing & Cashier Manager</h3>

      <article className='card grid'>
        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          <article className='card'>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Filtered Revenue</p>
            <h4 style={{ margin: '0.3rem 0 0' }}>{formatINR(revenueStats.total)}</h4>
          </article>
          <article className='card'>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Collected Amount</p>
            <h4 style={{ margin: '0.3rem 0 0' }}>{formatINR(revenueStats.received)}</h4>
          </article>
          <article className='card'>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Pending Balance</p>
            <h4 style={{ margin: '0.3rem 0 0' }}>{formatINR(revenueStats.balance)}</h4>
          </article>
          <article className='card'>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Invoices</p>
            <h4 style={{ margin: '0.3rem 0 0' }}>{filteredBills.length}</h4>
          </article>
        </div>
      </article>

      <form className='card grid' onSubmit={submitBill}>
        <h4 style={{ margin: 0 }}>Create Bill</h4>

        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          <input className='input' placeholder='Customer Name' value={form.customerName} onChange={(e) => setForm((prev) => ({ ...prev, customerName: e.target.value }))} />
          <input className='input' placeholder='Customer Phone' value={form.customerPhone} onChange={(e) => setForm((prev) => ({ ...prev, customerPhone: e.target.value }))} />
          <select className='select' value={form.eventType} onChange={(e) => setForm((prev) => ({ ...prev, eventType: e.target.value }))}>
            <option>General</option>
            <option>Marriage</option>
            <option>Portrait</option>
            <option>Corporate</option>
          </select>
          <input className='input' type='date' value={form.billingDate} onChange={(e) => setForm((prev) => ({ ...prev, billingDate: e.target.value }))} />
          <input className='input' type='date' value={form.deliveryDate} onChange={(e) => setForm((prev) => ({ ...prev, deliveryDate: e.target.value }))} />
          <select className='select' value={form.paymentMethod} onChange={(e) => setForm((prev) => ({ ...prev, paymentMethod: e.target.value }))}>
            <option>Cash</option>
            <option>Online</option>
            <option>Cash + Online</option>
          </select>
          <input className='input' placeholder='Assigned Photographers (comma separated)' value={form.assignedPhotographers} onChange={(e) => setForm((prev) => ({ ...prev, assignedPhotographers: e.target.value }))} />
          {form.eventType === 'Marriage' ? <input className='input' type='date' value={form.marriageDate} onChange={(e) => setForm((prev) => ({ ...prev, marriageDate: e.target.value }))} /> : null}
        </div>

        <div className='grid'>
          <p style={{ margin: '0 0 0.4rem' }}>Purpose (multiple)</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {purposeOptions.map((item) => (
              <label key={item} className='btn' style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: form.purposes.includes(item) ? 'rgba(201,168,76,0.18)' : undefined }}>
                <input type='checkbox' checked={form.purposes.includes(item)} onChange={() => togglePurpose(item)} />
                {item}
              </label>
            ))}
          </div>
          <input className='input' placeholder='Add custom purpose' value={customPurpose} onChange={(e) => setCustomPurpose(e.target.value)} />
        </div>

        <div className='grid'>
          <p style={{ margin: '0 0 0.4rem' }}>Pricing Items</p>
          {form.lineItems.map((item, index) => (
            <div key={`line-item-${index}`} className='grid' style={{ gridTemplateColumns: '2fr 1fr 1fr auto', gap: '0.5rem' }}>
              <input className='input' placeholder='Item description' value={item.description} onChange={(e) => updateLineItem(index, 'description', e.target.value)} />
              <input className='input' type='number' min='0' placeholder='Unit Price' value={item.unitPrice} onChange={(e) => updateLineItem(index, 'unitPrice', e.target.value)} />
              <input className='input' type='number' min='1' placeholder='Qty' value={item.quantity} onChange={(e) => updateLineItem(index, 'quantity', e.target.value)} />
              <button className='btn' type='button' onClick={() => removeLineItem(index)}>
                Remove
              </button>
            </div>
          ))}
          <button className='btn' type='button' onClick={addLineItem}>
            Add Pricing Row
          </button>
        </div>

        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))' }}>
          <input className='input' type='number' min='0' placeholder='Discount' value={form.discount} onChange={(e) => setForm((prev) => ({ ...prev, discount: e.target.value }))} />
          <input className='input' type='number' min='0' placeholder='Tax %' value={form.taxPercent} onChange={(e) => setForm((prev) => ({ ...prev, taxPercent: e.target.value }))} />
          <input className='input' type='number' min='0' placeholder='Advance Amount' value={form.advanceAmount} onChange={(e) => setForm((prev) => ({ ...prev, advanceAmount: e.target.value }))} />
          <input className='input' type='number' min='0' placeholder='Paid Amount (optional)' value={form.paidAmount} onChange={(e) => setForm((prev) => ({ ...prev, paidAmount: e.target.value }))} />
          <select className='select' value={form.status} onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}>
            <option>Pending</option>
            <option>Advance Received</option>
            <option>Partially Paid</option>
            <option>Paid</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </div>

        <textarea className='textarea' rows={3} placeholder='Billing notes, customer preferences, or delivery comments' value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />

        <div className='card' style={{ padding: '0.8rem' }}>
          <p style={{ margin: '0.1rem 0' }}>Subtotal: {formatINR(subtotal)}</p>
          <p style={{ margin: '0.1rem 0' }}>Estimated Total: {formatINR(totalAmount)}</p>
        </div>

        <button className='btn btn-solid' type='submit'>
          Save Bill
        </button>
      </form>

      <article className='card grid'>
        <h4 style={{ margin: 0 }}>Search Revenue by Customer</h4>
        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          <input className='input' placeholder='Search customer name' value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className='select' value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Advance Received</option>
            <option>Partially Paid</option>
            <option>Paid</option>
            <option>Delivered</option>
            <option>Overdue</option>
            <option>Cancelled</option>
          </select>
        </div>
      </article>

      <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {filteredBills.map((bill) => (
          <article key={bill.id} className='card'>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.7rem', flexWrap: 'wrap' }}>
              <h4 style={{ margin: 0 }}>{bill.customerName}</h4>
              <span style={{ color: 'var(--gold-light)' }}>{bill.invoiceNumber}</span>
            </div>

            <p style={{ margin: '0.35rem 0', color: 'var(--muted)' }}>
              Purpose: {bill.purposes.join(', ')}
            </p>
            <p style={{ margin: '0.35rem 0', color: 'var(--muted)' }}>
              Photographers: {bill.assignedPhotographers.length ? bill.assignedPhotographers.join(', ') : 'Not assigned'}
            </p>
            {bill.eventType === 'Marriage' && bill.marriageDate ? (
              <p style={{ margin: '0.35rem 0', color: 'var(--muted)' }}>Marriage Date: {formatDate(bill.marriageDate)}</p>
            ) : null}

            <p style={{ margin: '0.35rem 0' }}>Total: {formatINR(bill.totalAmount)}</p>
            <p style={{ margin: '0.35rem 0' }}>Paid: {formatINR(bill.paidAmount)}</p>
            <p style={{ margin: '0.35rem 0' }}>Balance: {formatINR(bill.balanceAmount)}</p>
            <p style={{ margin: '0.35rem 0' }}>Delivery: {formatDate(bill.deliveryDate)}</p>
            <p style={{ margin: '0.35rem 0' }}>Payment: {bill.paymentMethod}</p>

            <div className='grid' style={{ gridTemplateColumns: '1fr auto', gap: '0.5rem', marginTop: '0.6rem' }}>
              <input
                className='input'
                type='number'
                min='0'
                placeholder='Add payment amount'
                value={paymentDrafts[bill.id] || ''}
                onChange={(e) =>
                  setPaymentDrafts((prev) => ({
                    ...prev,
                    [bill.id]: e.target.value,
                  }))
                }
              />
              <button className='btn' type='button' onClick={() => recordPayment(bill.id)}>
                Add Payment
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
              <select className='select' value={bill.status} onChange={(e) => updateBillStatus(bill.id, e.target.value)}>
                <option>Pending</option>
                <option>Advance Received</option>
                <option>Partially Paid</option>
                <option>Paid</option>
                <option>Delivered</option>
                <option>Overdue</option>
                <option>Cancelled</option>
              </select>
              <button className='btn' type='button' onClick={() => setBills((prev) => prev.filter((item) => item.id !== bill.id))}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BillingManager;
