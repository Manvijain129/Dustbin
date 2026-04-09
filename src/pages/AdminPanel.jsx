import { motion } from "framer-motion";
import { Settings, Users, Database, Shield, AlertTriangle, CheckCircle } from "lucide-react";

function AdminPanel() {
  return (
    <div className="container py-8">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-eco-deep p-3 rounded-2xl shadow-lg shadow-eco-deep/20">
          <Shield className="text-white" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Admin Control Center</h1>
          <p className="opacity-60 text-lg">System-wide monitoring and report verification.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav (Desktop) */}
        <div className="lg:col-span-1 space-y-2">
          <AdminNavLink icon={<Database size={18} />} label="Overview" active />
          <AdminNavLink icon={<AlertTriangle size={18} />} label="Pending Reports" badge="12" />
          <AdminNavLink icon={<Users size={18} />} label="User Management" />
          <AdminNavLink icon={<Settings size={18} />} label="System Settings" />
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card"
          >
            <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
              <h2 className="text-xl font-bold">Recent Pending Reports</h2>
              <button className="text-primary text-sm font-bold hover:underline">View All</button>
            </div>

            <div className="space-y-4">
              {[
                { id: '#491', user: 'ayushman_r', type: 'Industrial', loc: 'Industrial Area Phase 2' },
                { id: '#492', user: 'eco_warrior', type: 'Electronic', loc: 'Metropolis Mall' },
                { id: '#493', user: 'green_soul', type: 'Chemical', loc: 'Harbor Gate' },
              ].map((report) => (
                <div key={report.id} className="admin-report-row">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono bg-black/5 px-2 py-1 rounded">{report.id}</span>
                    <div>
                      <p className="font-bold text-sm">@{report.user}</p>
                      <p className="text-xs opacity-50">{report.type} • {report.loc}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="icon-btn-success"><CheckCircle size={16} /></button>
                    <button className="icon-btn-danger"><AlertTriangle size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card">
              <h3 className="font-bold mb-4 flex items-center gap-2"><Users size={18} /> Community Growth</h3>
              <div className="h-24 bg-eco-mint/30 rounded-lg flex items-center justify-center border border-primary/20">
                <p className="text-primary font-bold">+24% this week</p>
              </div>
            </div>
            <div className="glass-card">
              <h3 className="font-bold mb-4 flex items-center gap-2"><Database size={18} /> Storage Status</h3>
              <div className="h-4 w-full bg-border rounded-full overflow-hidden mb-2">
                <div className="h-full bg-primary w-[65%]" />
              </div>
              <p className="text-xs opacity-60">65% of allocated capacity used</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .admin-report-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          transition: all var(--transition-fast);
        }
        .admin-report-row:hover {
          background: white;
          border-color: var(--primary);
        }
        .icon-btn-success {
          padding: 0.5rem;
          border-radius: var(--radius-md);
          color: var(--primary);
          background: rgba(16, 185, 129, 0.1);
          transition: all var(--transition-fast);
        }
        .icon-btn-success:hover {
          background: var(--primary);
          color: white;
        }
        .icon-btn-danger {
          padding: 0.5rem;
          border-radius: var(--radius-md);
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
          transition: all var(--transition-fast);
        }
        .icon-btn-danger:hover {
          background: #ef4444;
          color: white;
        }
      `}</style>
    </div>
  );
}

function AdminNavLink({ icon, label, badge, active = false }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-black/5 opacity-70 hover:opacity-100'}`}>
      <div className="flex items-center gap-3 font-semibold">
        {icon}
        <span>{label}</span>
      </div>
      {badge && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${active ? 'bg-white text-primary' : 'bg-primary text-white'}`}>{badge}</span>}
    </div>
  );
}

export default AdminPanel;