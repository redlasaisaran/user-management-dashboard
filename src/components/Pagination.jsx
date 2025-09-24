import React from 'react';

export default function Pagination({ total, perPage, currentPage, onPageChange, onPerPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="d-flex align-items-center justify-content-between mt-3">
      <div>
        <select className="form-select" style={{width:120}} value={perPage} onChange={e => onPerPageChange(Number(e.target.value))}>
          {[5,10,25,50,100].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      <nav>
        <ul className="pagination mb-0">
          <li className={`page-item ${currentPage===1? 'disabled':''}`}><button className="page-link" onClick={() => onPageChange(currentPage-1)}>Prev</button></li>
          {pages.map(p => (
            <li className={`page-item ${p===currentPage? 'active':''}`} key={p}><button className="page-link" onClick={() => onPageChange(p)}>{p}</button></li>
          ))}
          <li className={`page-item ${currentPage===totalPages? 'disabled':''}`}><button className="page-link" onClick={() => onPageChange(currentPage+1)}>Next</button></li>
        </ul>
      </nav>
    </div>
  );
}
