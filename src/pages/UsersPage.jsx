import React, { useEffect, useState } from 'react';
import { getUsers, deleteUser } from '../services/api';
import UserTable from '../components/UserTable';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import FilterPopup from '../components/FilterPopup';
import { toast } from 'react-toastify';

export default function UsersPage(){
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [sortDir, setSortDir] = useState('asc');

  useEffect(()=>{ fetchUsers(); }, []);

  async function fetchUsers(){
    try{
      setLoading(true);
      const users = await getUsers();
      // JSONPlaceholder returns name; we'll split into first/last for the UI
      const normalized = users.map(u => ({ ...u, name: u.name, department: u.company?.name ?? '' }));
      setAllUsers(normalized);
    }catch(err){
      toast.error('Failed to load users');
    }finally{ setLoading(false); }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try{
      await deleteUser(id);
      // remove locally
      setAllUsers(prev => prev.filter(u => u.id !== id));
      toast.success('User deleted (simulated)');
    }catch(err){
      toast.error('Failed to delete user');
    }
  };

  // filtering, searching
  const filtered = allUsers.filter(u => {
    const q = search.toLowerCase();
    if (q) if (!(`${u.name}`.toLowerCase().includes(q) || (u.email||'').toLowerCase().includes(q) || (u.department||'').toLowerCase().includes(q))) return false;
    if (filters.firstName) if (!u.name.toLowerCase().split(' ')[0].includes(filters.firstName.toLowerCase())) return false;
    if (filters.lastName) if (!u.name.toLowerCase().split(' ').slice(-1)[0].includes(filters.lastName.toLowerCase())) return false;
    if (filters.email) if (!(u.email||'').toLowerCase().includes(filters.email.toLowerCase())) return false;
    if (filters.department) if (!((u.department||'').toLowerCase().includes(filters.department.toLowerCase()))) return false;
    return true;
  });

  // sorting
  if (sortBy) {
    filtered.sort((a,b) => {
      let A = ''+ (sortBy === 'name' ? a.name : sortBy === 'email' ? a.email : a.department);
      let B = ''+ (sortBy === 'name' ? b.name : sortBy === 'email' ? b.email : b.department);
      if (sortDir === 'asc') return A.localeCompare(B);
      return B.localeCompare(A);
    });
  }

  const total = filtered.length;
  const start = (page-1)*perPage;
  const paginated = filtered.slice(start, start+perPage);

  const handleSort = (key) => {
    let dir = 'asc';
    if (sortBy === key) dir = sortDir === 'asc' ? 'desc' : 'asc';
    setSortBy(key); setSortDir(dir);
  };

  return (
    <div>
      <div className="d-flex gap-2 mb-3">
        <div style={{flex:1}}><SearchBar value={search} onChange={setSearch} /></div>
        <div><a className="btn btn-outline-primary" href="/add">Add User</a></div>
      </div>

      <FilterPopup onApply={(f)=>{ setFilters(f); setPage(1); }} />

      {loading ? <div className="text-center">Loading...</div> : (
        <>
          <UserTable users={paginated} onDelete={handleDelete} onSort={handleSort} sortBy={sortBy} sortDir={sortDir} />
          <Pagination total={total} perPage={perPage} currentPage={page} onPageChange={p=>setPage(Math.max(1, Math.min(Math.ceil(total/perPage), p)))} onPerPageChange={(n)=>{ setPerPage(n); setPage(1); }} />
        </>
      )}
    </div>
  );
}
