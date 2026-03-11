import { useContext } from 'react';
import { FormContext } from './FormContext'; // Adjust path as needed

export const useFormContext = () => {
  const context = useContext(FormContext);

  // Safety Check: If the hook is used outside the Provider, throw a helpful error.
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }

  return context;
};


// import { useFormContext } from '../hooks/useFormContext';

// const StepOne = () => {
//   const { formData, updateSecureData } = useFormContext();

//   return (
//     <div className="step-container">
//       <h3>Step 1: Identity</h3>
//       <input 
//         placeholder="Full Name"
//         value={formData.fullName}
//         onChange={(e) => updateSecureData('fullName', e.target.value)}
//       />
//       <input 
//         placeholder="PAN Card"
//         value={formData.pan}
//         onChange={(e) => updateSecureData('pan', e.target.value, { uppercase: true, maxLength: 10 })}
//       />
//     </div>
//   );
// };