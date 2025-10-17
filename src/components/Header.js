import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header style={{ 
      backgroundColor: '#394f7cff', 
      color: 'white', 
      padding: '10px 20px', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h2>Forum App</h2>
      {user && (
        <div>
          <span style={{ marginRight: '10px' }}>👤 {user.username}</span>
          <button onClick={logout} style={{ padding: '5px 10px' }}>Logout</button>
        </div>
      )}
    </header>
  );
}
