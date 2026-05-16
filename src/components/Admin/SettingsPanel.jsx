const SettingsPanel = ({ settings, setSettings }) => {
  const update = (field, value) => setSettings((prev) => ({ ...prev, [field]: value }));

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Studio Settings</h3>
      <article className='card grid'>
        <input className='input' value={settings.studioName} onChange={(e) => update('studioName', e.target.value)} />
        <input className='input' value={settings.owner} onChange={(e) => update('owner', e.target.value)} />
        <input className='input' value={settings.phone} onChange={(e) => update('phone', e.target.value)} />
        <input className='input' value={settings.email} onChange={(e) => update('email', e.target.value)} />
        <textarea className='textarea' rows={3} value={settings.address} onChange={(e) => update('address', e.target.value)} />
        <input className='input' value={settings.workingHours} onChange={(e) => update('workingHours', e.target.value)} />
      </article>
    </section>
  );
};

export default SettingsPanel;
