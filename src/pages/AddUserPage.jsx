import React from 'react';
import UserForm from '../components/UserForm';
import { createUser } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function AddUserPage(){
  const nav = useNavigate();

  const handleSubmit = async (payload) => {
    try{
      await createUser(payload);
      toast.success('User created (simulated)');
      nav('/');
    }catch(err){
      toast.error('Failed to create user');
    }
  };

  return (
    <div>
      <h3>Add User</h3>
      <div className="card p-3 bg-white">
        <UserForm initial={{ firstName:'', lastName:'', email:'', department:'' }} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
