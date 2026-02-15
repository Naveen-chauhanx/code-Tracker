import React, { useState } from 'react';
import styles from './LogSig.module.css';
import { authApi } from '../../api/api'; // Updated import
import { useNavigate } from 'react-router-dom';

const SignupCard = ({ active, position, onContinue }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!])[A-Za-z\d@#$%^&+=!]{6,}$/;

  const handleSignup = async () => {
    setError('');
    
    if (!name) return setError('Full Name is required');
    if (!email) return setError('Email is required');
    if (!emailPattern.test(email)) return setError('Please enter a valid email address');
    if (!password) return setError('Password is required');
    if (!passwordPattern.test(password)) return setError('Password must be at least 6 characters long, with 1 uppercase, 1 lowercase, and 1 number');
    if (!selectedTeam) return setError('Please select a team');
    
    try {
      const response = await authApi.signup({ name, email, password, team: selectedTeam }); // Updated to use authApi
      
      if (response.error) {
        setError(response.error); // Error from backend
      } else {
        alert('Signup successful! Verification code sent.');
        onContinue(email); // Show code entry screen
      }
      
    } catch (err) {
      console.error('Signup error:', err);
      setError(err.error || err.message || 'Signup failed. Please try again.'); // Updated error handling
    }
  };

  return (
    <div className={`${styles.authCard} ${active ? styles.active : ''} ${styles[position]}`}>
      <h2>Create Account</h2>
      <div className={styles.formGroup}>
        <label htmlFor="signup-name">Full Name</label>
        <input
          type="text"
          id="signup-name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="signup-email">Email</label>
        <input
          type="email"
          id="signup-email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="signup-password">Password</label>
        <div className={styles.passwordWrapper}>
          <input
            type={showPassword ? 'text' : 'password'}
            id="signup-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className={styles.showPasswordBtn}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {/* Team Selection Buttons */}
      <div className={styles.teamSelection}>
        <p>Choose your team:</p>
        <div className={styles.teamButtons}>
          <button
            type="button"
            className={`${styles.teamButton} ${selectedTeam === 'blue' ? styles.blueActive : styles.blue}`}
            onClick={() => setSelectedTeam('blue')}
          >
            Blue Team
          </button>
          <button
            type="button"
            className={`${styles.teamButton} ${selectedTeam === 'red' ? styles.redActive : styles.red}`}
            onClick={() => setSelectedTeam('red')}
          >
            Red Team
          </button>
        </div>
      </div>

      {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}

      <button className={styles.submitBtn} onClick={handleSignup}>
        Sign Up
      </button>
    </div>
  );
};

export default SignupCard;