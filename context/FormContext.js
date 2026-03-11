import { createContext, useState, useContext } from 'react';
import DOMPurify from 'dompurify';

const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    pan: "",
    fullName: "",
    income: "",
  });

  // Reusable secure updater
  const updateSecureData = (field, value, options = {}) => {
    let cleanValue = DOMPurify.sanitize(value);
    
    if (options.uppercase) cleanValue = cleanValue.toUpperCase();
    if (options.numeric) cleanValue = cleanValue.replace(/\D/g, '');

    setFormData(prev => ({ ...prev, [field]: cleanValue }));
  };

  return (
    <FormContext.Provider value={{ formData, updateSecureData }}>
      {children}
    </FormContext.Provider>
  );
};