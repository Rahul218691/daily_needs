import { useEffect } from 'react';

export const useSecurityShield = () => {
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    const handleKeyDown = (e) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J'))) {
        e.preventDefault();
      }
    };
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
};




/* Block Selection and Printing */
// body {
//   user-select: none;
//   -webkit-user-select: none;
// }

// @media print {
//   body { display: none !important; }
// }

// /* Blur the app if user switches tabs to prevent shoulder surfing */
// body:not(:focus-within) {
//   filter: blur(8px);
// }