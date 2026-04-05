import React, { useEffect, useState } from 'react';
import { getPayments, getDebts } from '../api/api';
import { CreditCard, Calendar, User, DollarSign, FileText, ArrowUpRight } from 'lucide-react';

function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [debts, setDebts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [paymentsRes, debtsRes] = await Promise.all([getPayments(), getDebts()]);
      setPayments(paymentsRes.data);
      setDebts(debtsRes.data);
    } catch (err) {
      console.error('Error fetching payments:', err);
    }
  };

  const getDebtorName = (debtId) => {
    const debt = debts.find(d => d.debt_id === debtId);
    return debt ? debt.debtor_name : 'Unknown';
  };

  const getDebtStatus = (debtId) => {
    const debt = debts.find(d => d.debt_id === debtId);
    return debt ? debt.status : 'N/A';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold text-clean-white tracking-tight">Payment Transactions</h1>
          <p className="text-muted-gray mt-1 text-lg">History of all payments received.</p>
        </div>
      </header>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-gray text-sm font-bold uppercase tracking-widest">Total Transactions</p>
              <h3 className="text-3xl font-bold text-clean-white mt-2">{payments.length}</h3>
            </div>
            <div className="bg-sky-accent/10 p-4 rounded-2xl text-sky-accent">
              <History size={32} />
            </div>
          </div>
        </div>
        <div className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-gray text-sm font-bold uppercase tracking-widest">Total Amount Collected</p>
              <h3 className="text-3xl font-bold text-emerald-400 mt-2">
                ${payments.reduce((sum, p) => sum + parseFloat(p.amount_paid), 0).toLocaleString(undefined, {minimumFractionDigits: 2})}
              </h3>
            </div>
            <div className="bg-emerald-500/10 p-4 rounded-2xl text-emerald-400">
              <DollarSign size={32} />
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-card rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 overflow-hidden">
        <div className="px-8 py-6 border-b border-navy-bg/50 flex items-center justify-between bg-navy-bg/10">
          <h2 className="text-xl font-bold text-clean-white flex items-center gap-2">
            <ArrowUpRight className="text-sky-accent" /> Recent Transactions
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-navy-bg/20">
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Date</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Debtor</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Method</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Notes</th>
                <th className="px-8 py-4 text-right text-xs font-bold text-muted-gray uppercase tracking-widest">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-bg/50">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-8 py-12 text-center text-muted-gray italic">No transactions found.</td>
                </tr>
              ) : (
                payments.map((payment) => {
                  const status = getDebtStatus(payment.debt_id);
                  return (
                    <tr key={payment.payment_id} className="hover:bg-navy-bg/10 transition-colors group">
                      <td className="px-8 py-5 whitespace-nowrap text-sm text-clean-white flex items-center gap-3">
                        <div className="p-2 bg-navy-bg/50 rounded-lg text-sky-accent">
                          <Calendar size={16} />
                        </div>
                        {new Date(payment.payment_date).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold text-clean-white">
                            {getDebtorName(payment.debt_id).charAt(0)}
                          </div>
                          <span className="text-sm font-semibold text-clean-white">{getDebtorName(payment.debt_id)}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                          status === 'paid' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <span className="px-3 py-1 bg-navy-bg/50 text-sky-accent rounded-full text-xs font-bold border border-sky-accent/10">
                          {payment.payment_method}
                        </span>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm text-muted-gray italic">
                        {payment.notes || '---'}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-bold text-emerald-400 font-mono">
                        +${parseFloat(payment.amount_paid).toLocaleString(undefined, {minimumFractionDigits: 2})}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Internal History component since we don't have it imported
const History = ({ size }) => <CreditCard size={size} />;

export default PaymentsPage;
