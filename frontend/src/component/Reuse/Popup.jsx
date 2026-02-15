import React, { useEffect } from 'react';
import styles from '../Reusecss/Popup.module.css';

const Popup = ({ message, type = 'error', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`${styles.popupContainer} ${styles[type]}`}>
      <div className={styles.popupContent}>
        {message}
        <button 
          className={styles.closeButton} 
          onClick={onClose}
          aria-label="Close popup"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Popup;