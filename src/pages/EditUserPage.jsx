import React, { useEffect, useState } from 'react';
import { getUser, updateUser } from '../services/api';
import UserForm from '../components/UserForm';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditUserPage(){
  const { id } = useParams();
  const nav = useNavigate();
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ fetch(); }, [id]);

  async function fetch(){
    try{
      setLoading(true);
      const u = await getUser(id);
      const [first, ...rest] = (u.name||'').split(' ');
      const last = rest.join(' ');
      setInitial({ firstName: first || '', lastName: last || '', email: u.email || '', department: u.company?.name || '' });
    }catch(err){
      toast.error('Failed to load user');
    }finally{ setLoading(false); }
  }

  const handleSubmit = async (payload) => {
    try{
      await updateUser(id, payload);
      toast.success('User updated (simulated)');
      nav('/');
    }catch(err){
      toast.error('Failed to update user');
    }
  };

  if (loading || !initial) return <div>Loading...</div>;

  return (
    <div>
      <h3>Edit User</h3>
      <div className="card p-3 bg-white">
        <UserForm initial={initial} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
