import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const BASE_URL = "https://mern-todo-21-api.vercel.app";
export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  // Get token and user from localStorage
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  // Axios headers
  const headers = {
    Authorization: token ? `Bearer ${token}` : ''
  };

  // Fetch todos
  const fetchTodos = async () => {
    try {
      if (!token || !user) {
        setError("User is not authenticated");
        return;
      }

      console.log("Fetching todos with token:", token);

      const response = await axios.get(`${BASE_URL}/api/todos`, { headers });
      setTodos(response.data);
      setError(null);
    } catch (err) {
      console.error("Fetch Todos Error:", err.response?.data || err.message);
      setError("Failed to fetch todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [token, user]);

  // Create Todo
  const createTodo = async (newTodo) => {
    try {
      if (!token || !user) {
        setError("User is not authenticated");
        return;
      }

      const response = await axios.post(`${BASE_URL}/api/todos`, newTodo, { headers });
      toast.success('Todo created successfully 🎉');

      // Refresh todos
      fetchTodos();
    } catch (err) {
      console.error("Create Todo Error:", err.response?.data || err.message);
      setError("Failed to create todo");
    }
  };

  // Update Todo
  const updateTodo = async (updatedTodo) => {
    try {
      if (!token || !user) {
        setError("User is not authenticated");
        return;
      }

      const response = await axios.put(`${BASE_URL}/api/todos/${updatedTodo._id}`, updatedTodo, { headers });
      toast.success('Todo updated successfully 🎉');

      // Update local state
      setTodos((prev) =>
        prev.map((todo) => (todo._id === updatedTodo._id ? response.data.todo : todo))
      );
    } catch (err) {
      console.error("Update Todo Error:", err.response?.data || err.message);
      setError("Failed to update todo");
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      if (!token || !user) {
        setError("User is not authenticated");
        return;
      }

      await axios.delete(`${BASE_URL}/api/todos/${id}`, { headers });
      toast.success('Todo deleted successfully 🎉');

      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (err) {
      console.error("Delete Todo Error:", err.response?.data || err.message);
      setError("Failed to delete todo");
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        createTodo,
        updateTodo,
        deleteTodo,
        fetchTodos,
        error,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
