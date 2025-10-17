// src/api/forumApi.js
import axios from "axios";

const headers = { "Content-Type": "application/x-www-form-urlencoded" };

// Create user
export const createUser = async (username, password) => {
  const res = await axios.post(
    "forumCreateUser.php",
    new URLSearchParams({ username, password }),
    { headers }
  );
  return res.data;
};

// Login user
export const loginUser = async (username, password) => {
  const res = await axios.post(
    "forumLogin.php",
    new URLSearchParams({ username, password }),
    { headers }
  );
  return res.data;
};

// Get all posts
export const getPosts = async (page = 1) => {
  const res = await axios.get(`forumGetPosts.php?page=${page}`);
  return res.data;
};

// Create new post
export const newPost = async (id, post) => {
  const res = await axios.post(
    "forumNewPost.php",
    new URLSearchParams({ id, post }),
    { headers }
  );
  return res.data;
};

// Delete a post
export const deletePost = async (id) => {
  const res = await axios.get(`forumDeletePost.php?id=${id}`);
  return res.data;
};

// Reply to a post
export const replyPost = async (user_id, post_id, reply) => {
  const res = await axios.post(
    "forumReplyPost.php",
    new URLSearchParams({ user_id, post_id, reply }),
    { headers }
  );
  return res.data;
};

// Delete a reply
export const deleteReply = async (id) => {
  const res = await axios.get(`forumDeleteReply.php?id=${id}`);
  return res.data;
};
