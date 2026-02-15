import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { authApi } from '../../api/api';
import styles from './LogSig.module.css';``

function ResetPassword() {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { id, token } = useParams();
  const [error, setError] = useState('');

  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!])[A-Za-z\d@#$%^&+=!]{6,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password) return setError('Password is required');
    if (!passwordPattern.test(password)) return setError('Password must be at least 6 characters long, with 1 uppercase, 1 lowercase, and 1 number');
    
    try { 
      const res = await authApi.resetPassword({id, token, password });
      console.log(res);
      alert('Password reset successful!');
      navigate('/logsig');

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.bgOverlay}></div>
      <div className={styles.authCard + ' ' + styles.active}>
        <h2>Reset Password</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="password">New Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your new password"
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              required
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
