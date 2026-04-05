import React, { useEffect, useState } from 'react';
import { getDebtors, createDebtor, updateDebtor, deleteDebtor } from '../api/api';
import { UserPlus, Trash2, Phone, MapPin, Edit, X, Check } from 'lucide-react';

function DebtorsPage() {
  const [debtors, setDebtors] = useState([]);
  const [formData, setFormData] = useState({ full_name: '', contact_info: '', address: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDebtors();
  }, []);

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
      if (editingId) {
        await updateDebtor(editingId, formData);
      } else {
        await createDebtor({ ...formData, user_id: 1 });
      }
      resetForm();
      fetchDebtors();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (debtor) => {
    setEditingId(debtor.debtor_id);
    setFormData({
      full_name: debtor.full_name,
      contact_info: debtor.contact_info || '',
      address: debtor.address || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setFormData({ full_name: '', contact_info: '', address: '' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this debtor?')) {
      try {
        await deleteDebtor(id);
        fetchDebtors();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold text-clean-white tracking-tight">Debtors Management</h1>
          <p className="text-muted-gray mt-1 text-lg">Manage and organize your list of debtors.</p>
        </div>
      </header>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-clean-white flex items-center gap-3">
            <div className={`p-2 rounded-lg ${editingId ? 'bg-amber-500/10 text-amber-400' : 'bg-sky-accent/10 text-sky-accent'}`}>
              {editingId ? <Edit size={22} /> : <UserPlus size={22} />} 
            </div>
            {editingId ? 'Edit Debtor Profile' : 'Register New Debtor'}
          </h2>
          {editingId && (
            <button 
              type="button" 
              onClick={resetForm}
              className="text-muted-gray hover:text-clean-white flex items-center gap-1 bg-navy-bg/30 px-3 py-1.5 rounded-lg transition-colors"
            >
              <X size={18} /> Cancel
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Full Name</label>
            <input
              type="text"
              placeholder="e.g. Juan Dela Cruz"
              className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all placeholder:text-muted-gray/40"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">Phone / Contact</label>
            <input
              type="text"
              placeholder="e.g. 0917 XXX XXXX"
              className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all placeholder:text-muted-gray/40"
              value={formData.contact_info}
              onChange={(e) => setFormData({ ...formData, contact_info: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-gray uppercase tracking-widest px-1">City / Province</label>
            <input
              type="text"
              placeholder="e.g. Quezon City"
              className="w-full bg-navy-bg border border-muted-gray/20 rounded-2xl p-4 text-clean-white focus:outline-none focus:border-sky-accent focus:ring-1 focus:ring-sky-accent/50 transition-all placeholder:text-muted-gray/40"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
        </div>

        <button 
          type="submit" 
          className={`px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
            editingId 
              ? 'bg-amber-500 text-navy-bg hover:bg-amber-400 shadow-amber-500/20' 
              : 'bg-sky-accent text-navy-bg hover:bg-sky-accent/90 shadow-sky-accent/20'
          } w-full md:w-auto`}
        >
          {editingId ? <><Check size={20} /> Update Debtor</> : <><UserPlus size={20} /> Add Debtor</>}
        </button>
      </form>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {debtors.map((debtor) => (
          <div key={debtor.debtor_id} className="bg-slate-card p-8 rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 relative group hover:border-sky-accent/30 transition-all duration-300">
            <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
              <button
                onClick={() => handleEdit(debtor)}
                className="bg-navy-bg/50 p-2.5 rounded-xl text-sky-accent hover:bg-sky-accent hover:text-navy-bg transition-all shadow-lg"
                title="Edit Debtor"
              >
                <Edit size={18} />
              </button>
              <button
                onClick={() => handleDelete(debtor.debtor_id)}
                className="bg-navy-bg/50 p-2.5 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-lg"
                title="Delete Debtor"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="w-14 h-14 bg-navy-bg/50 rounded-2xl flex items-center justify-center text-2xl font-bold text-sky-accent mb-6 border border-sky-accent/10">
              {debtor.full_name.charAt(0)}
            </div>

            <h3 className="text-2xl font-bold text-clean-white mb-4 group-hover:text-sky-accent transition-colors">{debtor.full_name}</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-gray">
                <div className="p-1.5 bg-navy-bg/30 rounded-lg">
                  <Phone size={16} className="text-sky-accent/70" />
                </div>
                <span className="text-sm font-medium">{debtor.contact_info || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-gray">
                <div className="p-1.5 bg-navy-bg/30 rounded-lg">
                  <MapPin size={16} className="text-sky-accent/70" />
                </div>
                <span className="text-sm font-medium">{debtor.address || 'N/A'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DebtorsPage;
