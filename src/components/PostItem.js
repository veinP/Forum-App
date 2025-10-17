import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { deletePost, replyPost } from '../api/forumApi';
import ReplyItem from './ReplyItem';

export default function PostItem({ post, refresh }) {
  const { user } = useContext(AuthContext);
  const [reply, setReply] = useState('');
  const [showReplies, setShowReplies] = useState(false);

  const handleDelete = async () => {
    await deletePost(post.id);
    refresh();
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    await replyPost(user.id, post.id, reply);
    setReply('');
    refresh();
  };

  return (
    <div
      style={{
        border: '1px solid #0a0b40ff',
        backgroundColor: '#3b578fff',
        marginBottom: '15px',
        padding: '15px',
        borderRadius: '10px',
      }}
    >
      <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>
        {post.user || 'Anonymous'}
      </p>
      <p style={{ marginBottom: '10px' }}>{post.post}</p>
      <p style={{ fontSize: '12px', opacity: 0.7 }}>{post.date}</p>

      <button
        onClick={() => setShowReplies(!showReplies)}
        style={{
          marginTop: '10px',
          backgroundColor: '#4c8196ff',
          color: '#e8e6e3',
          border: 'none',
          borderRadius: '5px',
          padding: '6px 12px',
          cursor: 'pointer',
        }}
      >
        {showReplies
          ? `Hide Replies (${post.reply?.length || 0})`
          : `View Replies (${post.reply?.length || 0})`}
      </button>

      {user && user.id === post.uid && (
        <button
          onClick={handleDelete}
          style={{
            background: 'none',
            color: 'red',
            marginLeft: '10px',
            cursor: 'pointer',
          }}
        >
          Delete
        </button>
      )}

      {showReplies && (
        <div style={{ marginTop: '10px' }}>
          {post.reply &&
            post.reply.map((r) => (
              <ReplyItem key={r.id} reply={r} refresh={refresh} />
            ))}
          <form onSubmit={handleReply} style={{ marginTop: '10px' }}>
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a reply..."
              style={{
                width: '70%',
                padding: '10px',
                borderRadius: '5px',
                border: '1px solid #333',
                backgroundColor: '#9eb5cbff',
                color: 'white',
              }}

            />
            <button
              type="submit"
              style={{
                backgroundColor: '#5a80a0ff',
                color: 'white',
                padding: '8px 12px',
                marginLeft: '10px',
                borderRadius: '5px',
                border: 'none',
              }}
            >
              Reply
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
