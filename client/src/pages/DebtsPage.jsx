import React, { useEffect, useState } from 'react';
import { getDebts, createDebt, getDebtors, deleteDebt, recordPayment } from '../api/api';
import { DollarSign, Calendar, AlertCircle, CreditCard, X, PlusCircle, History, Landmark } from 'lucide-react';

function DebtsPage() {
  const [debts, setDebts] = useState([]);
  const [debtors, setDebtors] = useState([]);
  const [formData, setFormData] = useState({ debtor_id: '', total_amount: '', due_date: '', interest_rate: 0 });
  const [selectedDebt, setSelectedDebt] = useState(null);
  const [paymentData, setPaymentData] = useState({ amount_paid: '', payment_date: new Date().toISOString().split('T')[0], payment_method: 'Cash', notes: '' });

  useEffect(() => {
    fetchDebts();
    fetchDebtors();
  }, []);

  const fetchDebts = async () => {
    try {
      const res = await getDebts();
      setDebts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDebtors = async () => {
    try {
      const res = await getDebtors();
      setDebtors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDebt({ ...formData, user_id: 1 });
      setFormData({ debtor_id: '', total_amount: '', due_date: '', interest_rate: 0 });
      fetchDebts();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    try {
      await recordPayment({ ...paymentData, debt_id: selectedDebt.debt_id });
      setPaymentData({ amount_paid: '', payment_date: new Date().toISOString().split('T')[0], payment_method: 'Cash', notes: '' });
      setSelectedDebt(null);
      fetchDebts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold text-clean-white tracking-tight">Debts Tracking</h1>
          <p className="text-muted-gray mt-1 text-lg">Record and monitor all financial obligations.</p>
        </div>
      </header>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 space-y-6">
        <h2 className="text-xl font-bold text-clean-white flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <PlusCircle size={22} />
          </div>
          Record New Debt
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Debtor</label>
            <select
              className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all appearance-none"
              value={formData.debtor_id}
              onChange={(e) => setFormData({ ...formData, debtor_id: e.target.value })}
              required
            >
              <option value="" className="bg-slate-card">Select Debtor</option>
              {debtors.map(d => <option key={d.debtor_id} value={d.debtor_id} className="bg-slate-card">{d.full_name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-gray">$</span>
              <input
                type="number"
                placeholder="0.00"
                className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 pl-8 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all placeholder:text-muted-gray/40"
                value={formData.total_amount}
                onChange={(e) => setFormData({ ...formData, total_amount: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Due Date</label>
            <input
              type="date"
              className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all"
              value={formData.due_date}
              onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Interest %</label>
            <input
              type="number"
              placeholder="0"
              className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all placeholder:text-muted-gray/40"
              value={formData.interest_rate}
              onChange={(e) => setFormData({ ...formData, interest_rate: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="bg-emerald-500 text-navy-bg px-8 py-4 rounded-2xl font-bold hover:bg-emerald-400 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
          <Landmark size={20} /> Add Debt
        </button>
      </form>

      {/* Table Section */}
      <div className="bg-slate-card rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 overflow-hidden">
        <div className="px-8 py-6 border-b border-navy-bg/50 flex items-center justify-between">
          <h2 className="text-xl font-bold text-clean-white">Debt List</h2>
          <div className="flex items-center text-muted-gray text-sm italic">
            <History size={16} className="mr-2" /> Recent records first
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-navy-bg/20">
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Debtor</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Total</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Remaining</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Due Date</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-bg/50">
              {debts.map((debt) => (
                <tr key={debt.debt_id} className="hover:bg-navy-bg/10 transition-colors group">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-clean-white mr-3">
                        {(debtors.find(d => d.debtor_id === debt.debtor_id)?.full_name || 'L').charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-clean-white">{debtors.find(d => d.debtor_id === debt.debtor_id)?.full_name || 'Loading...'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm text-muted-gray font-mono">
                    ${parseFloat(debt.total_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm font-bold text-rose-400 font-mono">
                    ${parseFloat(debt.remaining_balance).toLocaleString(undefined, {minimumFractionDigits: 2})}
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm text-muted-gray">
                    {new Date(debt.due_date).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                      debt.status === 'paid' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {debt.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-right">
                    <button
                      onClick={() => setSelectedDebt(debt)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 ml-auto transition-all transform hover:scale-105 active:scale-95 ${
                        debt.status === 'paid'
                          ? 'bg-muted-gray/10 text-muted-gray cursor-not-allowed opacity-50'
                          : 'bg-sky-accent text-navy-bg hover:bg-sky-accent/90 shadow-lg shadow-sky-accent/20'
                      }`}
                      disabled={debt.status === 'paid'}
                    >
                      <CreditCard size={16} /> Payment
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {selectedDebt && (
        <div className="fixed inset-0 bg-navy-bg/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in zoom-in duration-200">
          <div className="bg-slate-card rounded-3xl p-8 w-full max-w-md shadow-2xl border border-clean-white/10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-clean-white flex items-center gap-2">
                <CreditCard className="text-sky-accent" /> Record Payment
              </h2>
              <button 
                onClick={() => setSelectedDebt(null)} 
                className="p-2 hover:bg-navy-bg/50 rounded-xl text-muted-gray hover:text-clean-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="bg-navy-bg/50 p-4 rounded-2xl mb-6 border border-sky-accent/10">
              <p className="text-xs font-bold text-muted-gray uppercase tracking-widest mb-1">Debt Balance</p>
              <div className="flex justify-between items-end">
                <span className="text-clean-white font-medium">Total: ${selectedDebt.total_amount}</span>
                <span className="text-rose-400 text-xl font-bold">${selectedDebt.remaining_balance}</span>
              </div>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Amount Paid</label>
                <input
                  type="number"
                  className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent transition-all"
                  value={paymentData.amount_paid}
                  onChange={(e) => setPaymentData({ ...paymentData, amount_paid: e.target.value })}
                  max={selectedDebt.remaining_balance}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Payment Date</label>
                <input
                  type="date"
                  className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent transition-all"
                  value={paymentData.payment_date}
                  onChange={(e) => setPaymentData({ ...paymentData, payment_date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Method</label>
                <select
                  className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent transition-all appearance-none"
                  value={paymentData.payment_method}
                  onChange={(e) => setPaymentData({ ...paymentData, payment_method: e.target.value })}
                >
                  <option value="Cash" className="bg-slate-card">Cash</option>
                  <option value="Bank Transfer" className="bg-slate-card">Bank Transfer</option>
                  <option value="GCash" className="bg-slate-card">GCash</option>
                  <option value="PayMaya" className="bg-slate-card">PayMaya</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Notes</label>
                <textarea
                  className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent transition-all"
                  rows="2"
                  value={paymentData.notes}
                  onChange={(e) => setPaymentData({ ...paymentData, notes: e.target.value })}
                  placeholder="Optional details..."
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-sky-accent text-navy-bg py-4 rounded-2xl font-bold hover:bg-sky-accent/90 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-sky-accent/20 mt-2">
                Confirm Payment
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DebtsPage;