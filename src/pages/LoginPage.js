import React, { useState, useContext } from 'react';
import { loginUser } from '../api/forumApi';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await loginUser(username, password);
      console.log('RAW LOGIN RESPONSE:', res);

      if (res && res.success && res.user) {
        login(res.user); 
        navigate('/');
      } 
      
      else if (res && res.id) {
        login(res);
        navigate('/');
      } 
      else {
        setError('Invalid username or password.');
      }
    } catch (err) {
      console.error(err);
      setError('Login failed. Please try again.');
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
      <h2 style={{ textAlign: 'center' }}>Login</h2>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
          required
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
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
          Login
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}

      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Don’t have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}
