// src/components/ReplyItem.js
import React, { useContext } from 'react';
import { deleteReply } from '../api/forumApi';
import { AuthContext } from '../context/AuthContext';

export default function ReplyItem({ reply, refresh }) {
  const { user } = useContext(AuthContext);

  const handleDelete = async () => {
    await deleteReply(reply.id);
    refresh();
  };

  // Some replies use reply.user, others reply.username — handle both.
  const displayName = reply.user || reply.username || 'Anonymous';

  return (
    <div
      style={{
        marginLeft: '25px',
        marginTop: '8px',
        borderLeft: '2px solid #14532d',
        paddingLeft: '10px',
        backgroundColor: '#0c0f0a',
        borderRadius: '5px',
        padding: '8px 10px',
      }}
    >
      <p style={{ margin: '0 0 5px 0' }}>
        <strong style={{ color: '#86efac' }}>{displayName}</strong>: {reply.reply}
      </p>

      <p style={{ fontSize: '12px', opacity: 0.6 }}>{reply.date}</p>

      {user && user.id === reply.uid && (
        <button
          onClick={handleDelete}
          style={{
            color: 'red',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '12px',
            marginTop: '3px',
          }}
        >
          Delete
        </button>
      )}
    </div>
  );
}
