import React, { useState } from 'react';
import { createUser } from '../api/forumApi';
import { Link, useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await createUser(username, password);
      console.log('Register response:', res);

      if (res && res.id) {
        setMessage('✅ Account created successfully! Redirecting to login...');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setMessage('❌ Failed to create account. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setMessage('Error connecting to the server.');
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      textAlign: 'left',
      background: '#fff',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center' }}>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter a username"
          required
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a password"
          required
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <button type="submit" style={{
          width: '100%',
          marginTop: '10px',
          padding: '10px',
          backgroundColor: '#282c34',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}>
          Register
        </button>
      </form>

      {message && (
        <p
          style={{
            color: message.includes('✅') ? 'green' : 'red',
            marginTop: '10px'
          }}
        >
          {message}
        </p>
      )}

      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}
