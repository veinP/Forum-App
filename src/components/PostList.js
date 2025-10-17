import React from 'react';
import PostItem from './PostItem';

export default function PostList({ posts, refresh }) {
  if (!posts || posts.length === 0) return <p>No posts found.</p>;

  return (
    <div>
      {posts.map((p) => (
        <PostItem key={p.id} post={p} refresh={refresh} />
      ))}
    </div>
  );
}
