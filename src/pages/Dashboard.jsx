import { motion } from "framer-motion";
import { BarChart3, MapPin, CheckCircle, Clock } from "lucide-react";

function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="container section-padding">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">User Dashboard</h1>
        <p className="text-muted">Welcome back! Here's an overview of your eco-contributions.</p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-8"
      >
        {/* Stats Row */}
        <div className="grid-stats">
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-icon bg-primary-bg text-primary">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-sm text-muted">Verified Reports</p>
              <p className="stat-value">12</p>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-icon bg-blue-50 text-blue-500">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-muted">Pending Review</p>
              <p className="stat-value">3</p>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-icon bg-yellow-50 text-yellow-500">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-sm text-muted">Eco Points</p>
              <p className="stat-value">450</p>
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants} className="card p-0">
          <div className="card-header border-b">
            <h2 className="text-xl font-bold">Recent Reports</h2>
          </div>
          <div className="report-list">
            <ReportItem 
              status="verified"
              date="Oct 24, 2026"
              location="Central Park South"
              category="Plastic Waste"
            />
            <ReportItem 
              status="pending"
              date="Oct 22, 2026"
              location="5th Avenue & E 14th St"
              category="Electronic Recyclables"
            />
            <ReportItem 
              status="verified"
              date="Oct 15, 2026"
              location="Riverside Drive"
              category="Hazardous Material"
            />
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        .grid-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }
        .stat-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: var(--shadow-sm);
        }
        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
        }
        .border-b {
          border-bottom: 1px solid var(--border);
        }
        .card-header {
          padding: 1.5rem;
        }
        .report-list {
          display: flex;
          flex-direction: column;
        }
        .bg-blue-50 { background-color: #eff6ff; }
        .text-blue-500 { color: #3b82f6; }
        .bg-yellow-50 { background-color: #fefce8; }
        .text-yellow-500 { color: #eab308; }
        
        .bg-green-100 { background-color: #dcfce7; color: #16a34a; }
        .bg-yellow-100 { background-color: #fef9c3; color: #ca8a04; }

        .report-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
        }
        .report-item:last-child {
          border-bottom: none;
        }
        .report-item:hover {
          background-color: var(--surface-hover);
        }
        
        .p-0 { padding: 0 !important; }
        .text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
        .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
        .font-bold { font-weight: 700; }
        .font-medium { font-weight: 500; }
        .text-sm { font-size: 0.875rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-8 { gap: 2rem; }
        .gap-2 { gap: 0.5rem; }
        .items-center { align-items: center; }
      `}</style>
    </div>
  );
}

function ReportItem({ status, date, location, category }) {
  const isVerified = status === 'verified';
  
  return (
    <div className="report-item">
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex w-12 h-12 bg-background border border-border rounded-lg items-center justify-center text-muted">
          <MapPin size={20} />
        </div>
        <div>
          <h4 className="font-bold">{location}</h4>
          <p className="text-sm text-muted">{category} • {date}</p>
        </div>
      </div>
      <div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${isVerified ? 'bg-green-100' : 'bg-yellow-100'}`}>
          {isVerified ? 'Verified' : 'Pending'}
        </span>
      </div>
      <style>{`
        .hidden { display: none; }
        @media (min-width: 640px) {
          .sm\\:flex { display: flex; }
        }
        .w-12 { width: 3rem; }
        .h-12 { height: 3rem; }
        .bg-background { background-color: var(--background); }
        .rounded-lg { border-radius: var(--radius-lg); }
        .inline-flex { display: inline-flex; }
        .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
        .py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
        .rounded-full { border-radius: 9999px; }
        .text-xs { font-size: 0.75rem; }
      `}</style>
    </div>
  );
}

export default Dashboard;