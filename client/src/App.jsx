import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import DebtorsPage from './pages/DebtorsPage';
import DebtsPage from './pages/DebtsPage';
import Dashboard from './pages/Dashboard';
import PaymentsPage from './pages/PaymentsPage';
import RemindersPage from './pages/RemindersPage'; // Import the new page
import { LayoutDashboard, Users, Landmark, Receipt, Bell } from 'lucide-react'; // Import Bell icon

const SidebarLink = ({ to, children, icon: Icon }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-sky-accent text-navy-bg shadow-lg shadow-sky-accent/20' 
          : 'text-muted-gray hover:bg-slate-card hover:text-clean-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{children}</span>
    </Link>
  );
};

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-navy-bg text-clean-white font-sans selection:bg-sky-accent/30">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-card border-r border-navy-bg flex flex-col fixed inset-y-0 shadow-xl z-20">
          <div className="p-6 border-b border-navy-bg/50">
            <Link to="/" className="text-xl font-bold tracking-tight flex items-center space-x-3 group">
              <div className="bg-sky-accent text-navy-bg p-1.5 rounded-lg transform group-hover:rotate-12 transition-transform shrink-0">
                <Landmark size={24} />
              </div>
              <span className="text-clean-white leading-tight">Debt & Payment Tracking System</span>
            </Link>
          </div>
          
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto mt-4">
            <SidebarLink to="/" icon={LayoutDashboard}>Dashboard</SidebarLink>
            <SidebarLink to="/debtors" icon={Users}>Debtors</SidebarLink>
            <SidebarLink to="/debts" icon={Landmark}>Debts</SidebarLink>
            <SidebarLink to="/payments" icon={Receipt}>Payments</SidebarLink>
            <SidebarLink to="/reminders" icon={Bell}>Reminders</SidebarLink> {/* Added Reminders Link */}
          </nav>

          <div className="p-4 border-t border-navy-bg/50 text-[10px] text-muted-gray text-center uppercase tracking-widest">
            &copy; 2026 Debt & Payment Tracking System
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 ml-64 flex flex-col">
          <header className="h-16 bg-slate-card/80 backdrop-blur-md border-b border-navy-bg/50 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
            <div className="text-muted-gray text-sm">
              Overview / <span className="text-sky-accent font-medium uppercase tracking-widest text-[10px]">Financial Management</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right mr-2">
                <p className="text-xs text-muted-gray">Logged in as</p>
                <p className="text-sm font-semibold text-clean-white">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-sky-accent text-navy-bg flex items-center justify-center font-bold shadow-lg shadow-sky-accent/10">
                AD
              </div>
            </div>
          </header>

          <main className="p-8 min-h-[calc(100vh-64px)]">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/debtors" element={<DebtorsPage />} />
                <Route path="/debts" element={<DebtsPage />} />
                <Route path="/payments" element={<PaymentsPage />} />
                <Route path="/reminders" element={<RemindersPage />} /> {/* Added Reminders Route */}
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
