"use client";
import { useState, useEffect } from "react";

export default function RejectModal({ open, onClose, onSubmit, invoiceId }) {
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!open) setReason("");
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 transition-opacity"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative max-w-lg w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6" dir="rtl">
        <div className="flex items-start justify-between">
          <h3 className="!text-lg !font-bold">رد فاکتور{invoiceId}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (reason.trim().length < 10) {
              alert("لطفاً حداقل 10 کاراکتر برای دلیل وارد کنید.");
              return;
            }
            onSubmit({ invoiceId, reason });
            onClose();
          }}
          className="mt-4"
        >
          <label className="block text-sm mb-2">دلیل رد فاکتور (الزامی)</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            minLength={10}
            required
            rows={4}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:bg-gray-700 dark:border-gray-600"
            placeholder="لطفاً دلیل رد شدن فاکتور را به طور کامل شرح دهید..."
          />

          <div className="mt-4 flex items-center justify-end gap-2">
            <div>
              <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
                انصراف
              </button>
            </div>
            <div>
              <button type="submit" className="px-4 py-2 rounded btn btn-primary">
                ثبت رد فاکتور
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
