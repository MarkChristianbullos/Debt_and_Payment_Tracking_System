import React, { useEffect, useState } from 'react';
import { getDebts, getPayments } from '../api/api';
import { BarChart3, CreditCard, TrendingDown } from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({ totalDebt: 0, totalPaid: 0, pendingCount: 0 });

  const fetchData = async () => {
    try {
      const debtsRes = await getDebts();
      
      const totalDebt = debtsRes.data.reduce((sum, d) => sum + parseFloat(d.total_amount), 0);
      const totalRemaining = debtsRes.data.reduce((sum, d) => sum + parseFloat(d.remaining_balance), 0);
      const totalPaid = totalDebt - totalRemaining;
      const pendingCount = debtsRes.data.filter(d => d.status !== 'paid').length;

      setStats({ totalDebt, totalPaid, pendingCount });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold text-clean-white tracking-tight">Dashboard</h1>
          <p className="text-muted-gray mt-1 text-lg">Financial overview and statistics.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 group hover:border-sky-accent/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-gray text-sm font-medium uppercase tracking-wider">Total Debt</p>
              <h3 className="text-3xl font-bold text-clean-white mt-2">${stats.totalDebt.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
            </div>
            <div className="bg-blue-500/10 p-4 rounded-2xl text-blue-400 group-hover:scale-110 transition-transform">
              <BarChart3 size={32} />
            </div>
          </div>
        </div>

        <div className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 group hover:border-sky-accent/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-gray text-sm font-medium uppercase tracking-wider">Total Collected</p>
              <h3 className="text-3xl font-bold text-sky-accent mt-2">${stats.totalPaid.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
            </div>
            <div className="bg-sky-accent/10 p-4 rounded-2xl text-sky-accent group-hover:scale-110 transition-transform">
              <CreditCard size={32} />
            </div>
          </div>
        </div>

        <div className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 group hover:border-sky-accent/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-gray text-sm font-medium uppercase tracking-wider">Pending Debts</p>
              <h3 className="text-3xl font-bold text-orange-400 mt-2">{stats.pendingCount}</h3>
            </div>
            <div className="bg-orange-500/10 p-4 rounded-2xl text-orange-400 group-hover:scale-110 transition-transform">
              <TrendingDown size={32} />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Welcome Card */}
      <div className="bg-slate-card p-12 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 text-center bg-gradient-to-br from-slate-card to-navy-bg/30">
        <h2 className="text-3xl font-bold text-clean-white mb-4">Welcome to the Financial Control Center</h2>
        <p className="text-muted-gray max-w-2xl mx-auto text-lg leading-relaxed">
          Use the sidebar to navigate through your debtors, manage active debts, and review recent payment transactions. 
          Your financial data is updated in real-time.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
