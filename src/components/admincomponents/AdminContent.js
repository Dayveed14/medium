import { useEffect, useState } from "react";
import "../../css/Admin.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../Footer";

function AdminContent() {
  const [users, setUsers] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [posts, setPosts] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const getPosts = async () => {
      try {
        const result = await axios.get(
          "https://mediunbackend-1.onrender.com/api/posts",
        );
        const data = await result.data.data;
        console.log(result);
        setPosts(data);
        setTotalPosts(data.length);
      } catch (error) {
        console.log(error);
      }
    };
    const getUsers = async () => {
      try {
        const result = await axios.get(
          "https://mediunbackend-1.onrender.com/api/users",
        );
        const data = await result.data.data;
        console.log(result);
        setTotalUsers(data.length);
        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    };
    getUsers();
    getPosts();
  }, []);
  const deletePost = async (postId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?",
    );
    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `https://mediunbackend-1.onrender.com/api/posts/${postId}`,
      );
      alert("Deleted");
      const updatedPosts = posts.filter((post) => post._id !== postId);
      setPosts(updatedPosts);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const deleteUser = async (userId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?",
    );
    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `https://mediunbackend-1.onrender.com/api/users/${userId}`,
      );
      alert("Deleted");
      const updatedUsers = users.filter((user) => user._id !== userId);
      setUsers(updatedUsers);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };
  return (
    <div className="dashboard-content">
      <h3>Dashboard</h3>
      <div className="inner-content">
        <div className="card">
          <h2>Total Users</h2>
          <p>{totalUsers}</p>
        </div>
        <div className="card">
          <h2>Total Posts</h2>
          <p>{totalPosts}</p>
        </div>
      </div>

      <h2>Posts</h2>
      <table className="post-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Author First Name</th>
            <th>Author Last Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {posts.length ? (
            posts.map((post) => (
              <tr key={post._id}>
                <td>{post.title}</td>
                <td>{post.category}</td>
                <td>{post.first_name}</td>
                <td>{post.last_name}</td>
                <td>
                  <Link to={`/editpost/${post._id}`}>Edit Post</Link>
                  <button onClick={() => deletePost(post._id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td>No Post Found</td>
            </tr>
          )}
        </tbody>
      </table>

      <h1>Users</h1>
      <table className="user-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Summary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.first_name}</td>
                <td>{user.last_name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.summary}</td>
                <td>
                  <Link to={`/editusers/${user._id}`}>Edit User</Link>
                  <button onClick={() => deleteUser(user._id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td>No User Found</td>
            </tr>
          )}
        </tbody>
      </table>

      <Footer />
    </div>
  );
}
export default AdminContent;
