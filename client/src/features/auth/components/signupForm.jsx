import React, { useState } from 'react';

const SignupForm = ({ onSignup }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    onSignup(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2 style={{ marginBottom: '20px' }}>Create Admin Account</h2>
      
      <div style={inputGroup}>
        <label>Username</label>
        <input 
          type="text" 
          required 
          style={inputStyle}
          onChange={(e) => setFormData({...formData, username: e.target.value})} 
        />
      </div>

      <div style={inputGroup}>
        <label>Email</label>
        <input 
          type="email" 
          required 
          style={inputStyle}
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
        />
      </div>

      <div style={inputGroup}>
        <label>Password</label>
        <input 
          type="password" 
          required 
          style={inputStyle}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
        />
      </div>

      <div style={inputGroup}>
        <label>Confirm Password</label>
        <input 
          type="password" 
          required 
          style={inputStyle}
          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
        />
      </div>

      <button type="submit" style={btnStyle}>Register</button>
    </form>
  );
};

// Simple Styles
const formStyle = { display: 'flex', flexDirection: 'column', width: '100%' };
const inputGroup = { marginBottom: '15px', display: 'flex', flexDirection: 'column' };
const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px' };
const btnStyle = { padding: '12px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };

export default SignupForm;