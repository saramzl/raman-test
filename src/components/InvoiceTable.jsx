"use client";
import React, { useState } from "react";
import Image from "next/image";

// icons
import EditIcon from '../assets/icon/edit.svg';
import EyeIcon from '../assets/icon/eye.svg';

const statusMap = {
  draft: { className: "bg-secondary text-white", text: "پیش‌نویس" },
  pending_sales_deputy_approval: { className: "bg-warning text-dark", text: "منتظر تایید معاون فروش" },
  pending_ceo_approval: { className: "bg-warning text-dark", text: "منتظر تایید مدیرعامل" },
  pending_accounting_approval: { className: "bg-info text-dark", text: "منتظر تایید حسابداری" },
  pending_warehouse_processing: { className: "bg-primary text-white", text: "منتظر پردازش انبار" },
  pending_final_confirmation: { className: "bg-dark text-white", text: "منتظر تایید نهایی نماینده" },
  completed: { className: "bg-success text-white", text: "نهایی شده" },
  rejected: { className: "bg-danger text-white", text: "رد شده" },
};

function formatRials(amount) {
  try {
    return new Intl.NumberFormat('fa-IR').format(amount) + " ریال";
  } catch (e) {
    return amount + " ریال";
  }
}

export default function InvoiceTable({ invoices = [], onOpenReject, currentUserId = 2 }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalPages = Math.ceil(invoices.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedInvoices = invoices.slice(startIndex, startIndex + rowsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
        <div className="d-flex justify-content-end w-100">
          <select
            id="rowsPerPage"
            className="form-select d-inline-block w-auto"
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-striped  table-hover rounded">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>شماره فاکتور</th>
              <th>نام مشتری</th>
              <th>تاریخ</th>
              <th>مبلغ کل</th>
              <th>وضعیت</th>
              <th >عملیات</th>
            </tr>
          </thead>
          <tbody>
            {paginatedInvoices.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center text-muted">هیچ فاکتوری یافت نشد.</td>
              </tr>
            )}
            {paginatedInvoices.map((inv, idx) => {
              const status = statusMap[inv.status] || { className: "bg-secondary text-white", text: "نامشخص" };
              const isRejected = inv.status === 'rejected' && inv.rejection_reason;
              const isEditable = (currentUserId === inv.user_id && !['pending_warehouse_processing', 'pending_final_confirmation', 'completed'].includes(inv.status));

              return (
                <tr key={inv.id}>
                  <td>{startIndex + idx + 1}</td>
                  <td>
                    <div>
                      <strong>{inv.invoice_number || 'N/A'}</strong>
                      <br />
                      <span className={`badge mt-1 ${inv.commission_exempt ? 'bg-warning text-dark' : 'bg-secondary'}`}>
                        {inv.commission_exempt ? 'مستثنی' : 'عادی'}
                      </span>
                    </div>
                  </td>
                  <td>
                    <strong>{inv.customer_name || 'نامشخص'}</strong>
                    <div className="text-muted small mt-2">{inv.customer_phone || ''}</div>
                  </td>
                  <td>{inv.invoice_date || 'N/A'}</td>
                  <td className="text-success">{formatRials(inv.total || 0)}</td>
                  <td>
                    <span className={`badge ${status.className}`}>{status.text}</span>
                    {isRejected && <div className="text-danger small mt-1">{inv.rejection_reason}</div>}
                  </td>
                  <td>
                    <div className="d-flex gap-1 flex-wrap">
                      <button className="btn btn-sm btn-outline-danger text-nowrap" onClick={() => onOpenReject(inv.invoice_number)}>رد فاکتور</button>
                      <button className="btn btn-sm btn-outline-secondary"><Image src={EyeIcon} alt="" width={20} /></button>
                      {isEditable && <button className="btn btn-sm btn-outline-primary"><Image src={EditIcon} alt="" width={20} /></button>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/*Pagination */}
      <nav aria-label="Page navigation example">
        <ul className="pagination">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link"
              aria-label="Previous"
              onClick={() => handlePageChange(currentPage - 1)}
            >
              <span aria-hidden="true">&laquo;</span>
            </button>
          </li>

          {[...Array(totalPages)].map((_, i) => (
            <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
              <button className="page-link" onClick={() => handlePageChange(i + 1)}>
                {i + 1}
              </button>
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link"
              aria-label="Next"
              onClick={() => handlePageChange(currentPage + 1)}
            >
              <span aria-hidden="true">&raquo;</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
