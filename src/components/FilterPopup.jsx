import React, { useState } from 'react';

export default function FilterPopup({ onApply }) {
  const [filters, setFilters] = useState({ firstName:'', lastName:'', email:'', department:'' });

  return (
    <div className="card p-3 mb-3">
      <div className="row g-2">
        <div className="col-md-3"><input className="form-control" placeholder="First name" value={filters.firstName} onChange={e=>setFilters({...filters, firstName:e.target.value})} /></div>
        <div className="col-md-3"><input className="form-control" placeholder="Last name" value={filters.lastName} onChange={e=>setFilters({...filters, lastName:e.target.value})} /></div>
        <div className="col-md-3"><input className="form-control" placeholder="Email" value={filters.email} onChange={e=>setFilters({...filters, email:e.target.value})} /></div>
        <div className="col-md-3"><input className="form-control" placeholder="Department" value={filters.department} onChange={e=>setFilters({...filters, department:e.target.value})} /></div>
      </div>
      <div className="mt-2 text-end">
        <button className="btn btn-secondary me-2" onClick={() => { setFilters({ firstName:'', lastName:'', email:'', department:'' }); onApply({}); }}>Clear</button>
        <button className="btn btn-primary" onClick={() => onApply(filters)}>Apply</button>
      </div>
    </div>
  );
}
