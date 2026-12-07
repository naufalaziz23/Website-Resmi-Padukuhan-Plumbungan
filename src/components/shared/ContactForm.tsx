'use client';

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div>
      {submitted && (
        <div className="flex items-start gap-3 bg-brand-green-light border border-brand-green/20 text-brand-dark rounded-xl p-4 mb-5 text-sm">
          <CheckCircle2 className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
          <div>
            <strong>Pesan terkirim (Demo):</strong> Terima kasih atas pesan Anda. Fitur pengiriman otomatis memerlukan integrasi layanan email atau backend.
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Nama Lengkap *</label>
          <input
            required
            type="text"
            placeholder="Masukkan nama lengkap Anda"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-green"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Nomor HP / WhatsApp</label>
          <input
            type="tel"
            placeholder="08xx-xxxx-xxxx"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-green"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Jenis Pesan *</label>
          <select
            required
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-green bg-white"
          >
            <option value="">Pilih jenis pesan</option>
            <option value="pertanyaan">Pertanyaan Umum</option>
            <option value="pengaduan">Pengaduan</option>
            <option value="aspirasi">Saran / Aspirasi</option>
            <option value="layanan">Permohonan Layanan</option>
            <option value="lainnya">Lainnya</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Pesan *</label>
          <textarea
            required
            rows={5}
            placeholder="Tuliskan pesan Anda di sini..."
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand-green resize-none"
          />
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 w-full bg-brand-green hover:bg-brand-green-secondary text-white font-semibold py-3 rounded-xl transition-colors"
        >
          <Send className="w-4 h-4" />
          Kirim Pesan
        </button>
      </form>
    </div>
  );
}
