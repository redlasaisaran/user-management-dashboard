import React from 'react';
import { Link } from 'react-router-dom';

export default function UserTable({ users, onDelete, onSort, sortBy, sortDir }) {
  const sortIcon = (key) => {
    if (sortBy !== key) return '';
    return sortDir === 'asc' ? '▲' : '▼';
  };

  return (
    <table className="table table-striped bg-white">
      <thead>
        <tr>
          <th>ID</th>
          <th style={{cursor:'pointer'}} onClick={() => onSort('name')}>Name {sortIcon('name')}</th>
          <th style={{cursor:'pointer'}} onClick={() => onSort('email')}>Email {sortIcon('email')}</th>
          <th style={{cursor:'pointer'}} onClick={() => onSort('dept')}>Department {sortIcon('dept')}</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.department ?? ''}</td>
            <td className="table-actions">
              <Link className="btn btn-sm btn-outline-primary" to={`/edit/${u.id}`}>Edit</Link>
              {' '}
              <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(u.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
