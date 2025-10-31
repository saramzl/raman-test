"use client";
import { useState, useMemo } from "react";
import InvoiceTable from "../../components/InvoiceTable";
import RejectModal from "../../components/RejectModal";
import { MOCK_INVOICES } from "../../data/invoices";
import moment from 'jalali-moment';
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

export default function InvoicesPage() {
  const CURRENT_USER_ID = 2;
  const [loading, setLoading] = useState(false);
  const [invoices, setInvoices] = useState(MOCK_INVOICES);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [activeInvoiceId, setActiveInvoiceId] = useState(null);
  const [formFilters, setFormFilters] = useState({
    dateFrom: "",
    dateTo: "",
    invoiceNumber: "",
    customer: "",
    price: ""
  });
  const [filters, setFilters] = useState({
    dateFrom: "",
    dateTo: "",
    invoiceNumber: "",
    customer: "",
    price: ""
  });


  // search 
  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      setFilters(formFilters);
      setLoading(false);
    }, 500);
  };

  // modal
  const openReject = (invoiceId) => {
    setActiveInvoiceId(invoiceId);
    setRejectOpen(true);
  };
  const closeReject = () => {
    setRejectOpen(false);
    setActiveInvoiceId(null);
  };
  const handleRejectSubmit = ({ invoiceId, reason }) => {
    setInvoices(prev => prev.map(inv => inv.id === invoiceId ? { ...inv, status: 'rejected', rejection_reason: reason } : inv));
    alert(`فاکتور ${invoiceId} رد شد (شبیه‌سازی).`);
  };

  // filter
  const filtered = useMemo(() => {
    return invoices.filter(inv => {
      if (filters.dateFrom && inv.invoice_date < filters.dateFrom) return false;
      if (filters.dateTo && inv.invoice_date > filters.dateTo) return false;
      if (filters.invoiceNumber && !inv.invoice_number.toLowerCase().includes(filters.invoiceNumber.toLowerCase())) return false;
      if (filters.customer && !inv.customer_name.toLowerCase().includes(filters.customer.toLowerCase())) return false;
      if (filters.price) {
        const sanitized = filters.price.replace(/[^0-9]/g, "");
        const rowPrice = String(inv.total || "");
        if (!rowPrice.includes(sanitized)) return false;
      }
      return true;
    });
  }, [invoices, filters]);

  const clearFilters = () => {
    setFormFilters({ dateFrom: "", dateTo: "", invoiceNumber: "", customer: "", price: "" });
    setFilters({ dateFrom: "", dateTo: "", invoiceNumber: "", customer: "", price: "" });
  };

  // convert date 
  const convertDateToPersian = (date) => {
    if (!date) return '';
    return moment(date).locale("fa").format("YYYY/MM/DD");
  };
  const weekDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];


  // Add commas as thousand separators
  const formatAmount = (value) => {
    if (!value) return '';
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  const handleAmountChange = (input) => {
    const rawValue = input.replace(/,/g, '');
    if (/^\d*$/.test(rawValue)) {
      setFormFilters(f => ({ ...f, price: rawValue }));
    }
  };



  return (
    <main className="p-2 sm:p-6 md:p-8 lg:p-10 max-w-8xl mx-auto" dir="rtl">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-4 sm:p-6 md:p-8 lg:p-10">

        <header className="flex items-center justify-between mb-6">
          <h1 className="!text-2xl font-bold">لیست فاکتورها</h1>
        </header>

        {/* filter*/}
        <section className="mb-6 border-1 border-solid border-primary p-4 rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 ">
            <div className="flex-column d-flex">
              <label className="block mb-1 text-sm">از تاریخ</label>
              <DatePicker
                weekDays={weekDays}
                value={formFilters.dateFrom}
                onChange={(date) => setFormFilters(f => ({ ...f, dateFrom: convertDateToPersian(date.toDate()) }))}
                calendar={persian}
                locale={persian_fa}
              />
            </div>
            <div className="flex-column d-flex">
              <label className="block mb-1 text-sm">تا تاریخ</label>
              <DatePicker
                weekDays={weekDays}
                value={formFilters.dateTo}
                onChange={(date) => setFormFilters(f => ({ ...f, dateTo: convertDateToPersian(date.toDate()) }))}
                calendar={persian}
                locale={persian_fa}
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">شماره فاکتور</label>
              <input
                value={formFilters.invoiceNumber}
                onChange={(e) => setFormFilters(f => ({ ...f, invoiceNumber: e.target.value }))}
                className="w-full border rounded p-2 form-control"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">نام مشتری</label>
              <input
                value={formFilters.customer}
                onChange={(e) => setFormFilters(f => ({ ...f, customer: e.target.value }))}
                className="w-full border rounded p-2 form-control"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">مبلغ کل (ریال)</label>
              <input
                value={formatAmount(formFilters.price)}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="w-full border rounded p-2 form-control"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 w-100">
            <button onClick={clearFilters} className="btn px-4 py-2 !rounded btn-outline-danger">پاک کردن فیلتر</button>
            <button
              onClick={handleSearch}
              className="btn px-4 py-2 !rounded btn-primary flex items-center gap-2"
              disabled={loading}
            >
              {loading && (
                <span className="spinner-border spinner-border-sm text-white ml-2" role="status" aria-hidden="true"></span>
              )}
            جستجو
            </button>
          </div>
        </section>

        {/* tabel*/}
        <section>
        <div className="text-sm text-gray-600 -mb-8">{filtered.length} مورد نمایش داده می‌شود</div>

          <InvoiceTable invoices={filtered} onOpenReject={openReject} currentUserId={CURRENT_USER_ID} />
        </section>

      </div>

      <RejectModal open={rejectOpen} onClose={closeReject} onSubmit={handleRejectSubmit} invoiceId={activeInvoiceId} />
    </main>
  );
}
