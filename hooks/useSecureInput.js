import { useState } from 'react';
import DOMPurify from 'dompurify';

export const useSecureInput = (initialValue = "", options = {}) => {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    let input = e.target.value;

    // 1. Basic Sanitization (Remove HTML tags immediately)
    const cleanInput = DOMPurify.sanitize(input, { ALLOWED_TAGS: [] });

    // 2. Check if a script was attempted (for your "Security Alert")
    if (input !== cleanInput) {
      setError("Potential script injection blocked!");
      return; // Stop the update
    }

    // 3. Optional Regex Filtering (e.g., only Alphanumeric for PAN)
    if (options.pattern && !options.pattern.test(cleanInput) && cleanInput !== "") {
      setError("Invalid characters detected");
      return;
    }

    // 4. Length Check
    if (options.maxLength && cleanInput.length > options.maxLength) return;

    setError(null);
    setValue(options.uppercase ? cleanInput.toUpperCase() : cleanInput);
  };

  return { value, handleChange, error, setValue };
};



// const PANInput = () => {
//     const { value, handleChange, error } = useSecureInput("", {
//       pattern: /^[a-zA-Z0-9]*$/, // Alphanumeric only
//       maxLength: 10,
//       uppercase: true
//     });
  
//     return (
//       <div>
//         <label>Enter PAN:</label>
//         <input value={value} onChange={handleChange} className={error ? 'input-error' : ''} />
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//       </div>
//     );
//   };