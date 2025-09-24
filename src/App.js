import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import UsersPage from './pages/UsersPage';
import AddUserPage from './pages/AddUserPage';
import EditUserPage from './pages/EditUserPage';
import { ToastContainer } from 'react-toastify';

export default function App() {
  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg navbar-light bg-white mb-4 shadow-sm rounded">
        <div className="container-fluid">
          <h1 className="navbar-brand" to="/">User Management Dashboard</h1>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><p className="nav-link" to="/">Users</p></li>
              <li className="nav-item"><Link className="nav-link" to="/add">Add User</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/add" element={<AddUserPage />} />
        <Route path="/edit/:id" element={<EditUserPage />} />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
