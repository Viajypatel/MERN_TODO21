import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import TeacherStudent from './pages/TeacherStudent';
import PrivateRoute from './component/PrivateRoute';
import './App.css'; // optional custom styles

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-right" />

        {/* Center container for all pages */}
        <div className="flex flex-col bg-gray-50 text-gray-900">
          
              <Routes>
                {/* Protected route */}
                <Route element={<PrivateRoute />}>
                  <Route path="/home" element={<Home />} />
                </Route>

                <Route path="/ts" element={<TeacherStudent />} />
                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
              </Routes>
           
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
