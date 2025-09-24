import React, { useState, useEffect } from 'react';

function validateEmail(email){
  return /\S+@\S+\.\S+/.test(email);
}

export default function UserForm({ initial = { firstName:'', lastName:'', email:'', department:'' }, onSubmit }){
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(()=>{ setForm(initial); setErrors({}); }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.firstName) newErrors.firstName = 'First name required';
    if (!form.lastName) newErrors.lastName = 'Last name required';
    if (!form.email) newErrors.email = 'Email required';
    else if (!validateEmail(form.email)) newErrors.email = 'Invalid email';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      // transform to API shape (JSONPlaceholder stores 'name')
      const payload = { ...form, name: `${form.firstName} ${form.lastName}` };
      onSubmit(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row g-2">
        <div className="col-md-6">
          <label className="form-label">First Name</label>
          <input className="form-control" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} />
          {errors.firstName && <div className="text-danger small">{errors.firstName}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label">Last Name</label>
          <input className="form-control" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} />
          {errors.lastName && <div className="text-danger small">{errors.lastName}</div>}
        </div>
        <div className="col-md-6 mt-2">
          <label className="form-label">Email</label>
          <input className="form-control" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          {errors.email && <div className="text-danger small">{errors.email}</div>}
        </div>
        <div className="col-md-6 mt-2">
          <label className="form-label">Department</label>
          <input className="form-control" value={form.department} onChange={e=>setForm({...form, department:e.target.value})} />
        </div>
      </div>

      <div className="mt-3 text-end">
        <button className="btn btn-primary" type="submit">Save</button>
      </div>
    </form>
  );
}
