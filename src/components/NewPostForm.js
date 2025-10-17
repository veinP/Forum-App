import React, { useState } from 'react';

export default function NewPostForm({ onSubmit }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a new post..."
        rows="3"
        style={{ width: '100%', padding: '10px' }}
      />
      <button type="submit" style={{ marginTop: '5px' }}>Post</button>
    </form>
  );
}
