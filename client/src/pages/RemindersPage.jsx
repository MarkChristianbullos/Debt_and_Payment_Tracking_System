import React, { useEffect, useState } from 'react';
import { getReminders } from '../api/api'; // Import getReminders
import { Calendar, Bell, FileText, AlarmClock } from 'lucide-react'; // Using Bell for Reminders

function RemindersPage() {
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const res = await getReminders();
      setReminders(res.data);
    } catch (err) {
      console.error('Error fetching reminders:', err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold text-clean-white tracking-tight">Reminders</h1>
          <p className="text-muted-gray mt-1 text-lg">Manage and view upcoming debt reminders.</p>
        </div>
      </header>

      <div className="bg-slate-card rounded-3xl shadow-xl shadow-navy-bg/50 border border-clean-white/5 overflow-hidden">
        <div className="px-8 py-6 border-b border-navy-bg/50 flex items-center justify-between bg-navy-bg/10">
          <h2 className="text-xl font-bold text-clean-white flex items-center gap-2">
            <Bell className="text-sky-accent" /> Scheduled Reminders
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-navy-bg/20">
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Debtor</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Reminder Date</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Deadline</th> {/* New Column */}
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Message</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-muted-gray uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-bg/50">
              {reminders.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-muted-gray italic">No reminders set yet.</td>
                </tr>
              ) : (
                reminders.map((reminder) => (
                  <tr key={reminder.id} className="hover:bg-navy-bg/10 transition-colors">
                    <td className="px-8 py-5 whitespace-nowrap text-sm font-semibold text-clean-white">
                      {reminder.debtor_name || 'N/A'} 
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-clean-white flex items-center gap-2">
                      <Calendar size={16} className="text-sky-accent/70" />
                      {new Date(reminder.reminder_date).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-rose-400 font-bold"> {/* Deadline */}
                      {new Date(reminder.due_date).toLocaleDateString()} 
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-muted-gray">
                      {reminder.message}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                        reminder.status === 'sent' 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {reminder.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default RemindersPage;
