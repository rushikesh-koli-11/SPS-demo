export const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value);
export const isPhone = (value) => /^\d{10}$/.test(value.replace(/\D/g, ''));

export const validateRequired = (entries) => {
  const errors = {};
  Object.entries(entries).forEach(([key, value]) => {
    if (!String(value || '').trim()) {
      errors[key] = 'This field is required';
    }
  });
  return errors;
};
