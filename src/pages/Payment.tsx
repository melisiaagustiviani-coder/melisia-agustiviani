import React from "react";
import { PageWrapper } from "../components/PageWrapper";
import { courses } from "../data/courses";
import { formatRupiah } from "../lib/utils";
import { CreditCard, ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";

interface PaymentProps {
  courseId: string | null;
  onBack: () => void;
  onSuccess: () => void;
}

export const Payment: React.FC<PaymentProps> = ({ courseId, onBack, onSuccess }) => {
  const course = courses.find((c) => c.id === courseId);
  const [method, setMethod] = React.useState("gopay");
  const [isProcessing, setIsProcessing] = React.useState(false);

  if (!course) return null;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 1500);
  };

  const paymentMethods = [
    { id: "gopay", name: "GoPay / QRIS", icon: "📱" },
    { id: "visa", name: "Kartu Kredit / Debit", icon: "💳" },
    { id: "va", name: "Virtual Account", icon: "🏦" },
  ];

  const total = course.price;
  const adminFee = 2500;

  return (
    <PageWrapper>
      <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 font-medium mb-8 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Kembali ke Detail Kursus
          </button>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Payment Options */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-8 flex items-center gap-3">
                  <CreditCard className="text-brand-600" /> Pilih Metode Pembayaran
                </h2>

                <div className="space-y-4">
                  {paymentMethods.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMethod(m.id)}
                      className={`w-full flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${
                        method === m.id 
                        ? "border-brand-600 bg-brand-50" 
                        : "border-slate-100 hover:border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{m.icon}</span>
                        <span className="font-bold text-slate-900">{m.name}</span>
                      </div>
                      {method === m.id && (
                        <div className="bg-brand-600 p-1 rounded-full text-white">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
                 <h2 className="text-xl font-bold mb-6">Konfirmasi Data</h2>
                 <p className="text-slate-500 mb-6 font-medium">Link akses kursus akan dikirimkan ke email terdaftar Anda setelah pembayaran dikonfirmasi.</p>
                 <div className="grid sm:grid-cols-2 gap-4">
                   <div className="space-y-1">
                     <span className="text-xs font-bold text-slate-400 uppercase">Nama</span>
                     <p className="font-bold text-slate-900">User DigiLearn</p>
                   </div>
                   <div className="space-y-1">
                     <span className="text-xs font-bold text-slate-400 uppercase">Email</span>
                     <p className="font-bold text-slate-900">user@example.com</p>
                   </div>
                 </div>
              </div>
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl p-8 space-y-6">
                <h2 className="text-xl font-bold text-slate-900 border-b border-slate-50 pb-4">Ringkasan Pesanan</h2>
                
                <div className="flex gap-4">
                   <img src={course.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                   <div>
                     <h3 className="font-bold text-sm text-slate-900 line-clamp-2">{course.title}</h3>
                     <span className="text-xs font-medium text-brand-600 uppercase tracking-wider">{course.category}</span>
                   </div>
                </div>

                <div className="space-y-3 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Harga Kursus</span>
                    <span className="font-bold text-slate-900">{formatRupiah(course.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Biaya Layanan</span>
                    <span className="font-bold text-slate-900">{formatRupiah(adminFee)}</span>
                  </div>
                  <div className="flex justify-between text-lg pt-4 border-t border-slate-100">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="font-bold text-brand-600">{formatRupiah(total + adminFee)}</span>
                  </div>
                </div>

                <button 
                  onClick={handlePay}
                  disabled={isProcessing}
                  className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-xl transition-all ${
                    isProcessing 
                    ? "bg-slate-400 cursor-not-allowed" 
                    : "bg-brand-600 hover:bg-brand-700 shadow-brand-100"
                  }`}
                >
                  {isProcessing ? "Memproses..." : "Bayar Sekarang"}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
                  <ShieldCheck className="w-4 h-4" /> Transaksi Terenkripsi & Aman
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};
