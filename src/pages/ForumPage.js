import React, { useEffect, useState, useContext } from 'react';
import { getPosts, newPost } from '../api/forumApi';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';
import PostList from '../components/PostList';
import NewPostForm from '../components/NewPostForm';

export default function ForumPage() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadPosts = async (p = 1) => {
    setLoading(true);
    try {
      const data = await getPosts(p);
      setPosts(data);
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts(page);
  }, [page]);

  const handleNewPost = async (text) => {
    try {
      await newPost(user.id, text);
      loadPosts(page);
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#adc0e1ff',
        color: '#cfd7efff',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <Header />
      <main
        style={{
          maxWidth: '800px',
          margin: '30px auto',
          textAlign: 'left',
          padding: '20px',
        }}
      >
        {user && <NewPostForm onSubmit={handleNewPost} />}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <PostList posts={posts} refresh={() => loadPosts(page)} />
        )}
      </main>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          style={navButton}
        >
          Prev
        </button>
        <span style={{ margin: '0 10px' }}>Page {page}</span>
        <button onClick={() => setPage((p) => p + 1)} style={navButton}>
          Next
        </button>
      </div>
    </div>
  );
}

const navButton = {
  backgroundColor: '#639fcfff',
  color: '#d1fae5',
  border: 'none',
  borderRadius: '6px',
  padding: '8px 16px',
  cursor: 'pointer',
};
