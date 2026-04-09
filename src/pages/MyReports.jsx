import { motion } from "framer-motion";
import { CheckCircle2, Clock, MapPin, Tag, ChevronRight } from "lucide-react";

const mockReports = [
  { id: 1, type: "Plastic", location: "Central Park West", status: "Verified", date: "2024-03-25" },
  { id: 2, type: "Organic", location: "Downtown Heights", status: "Pending", date: "2024-03-24" },
  { id: 3, type: "Paper", location: "Greenwood Library", status: "In Progress", date: "2024-03-22" },
];

function MyReports() {
  return (
    <div className="container py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Reports</h1>
          <p className="opacity-60">History of your cleanup contributions.</p>
        </div>
        <div className="flex gap-3">
          <div className="filter-chip active">All</div>
          <div className="filter-chip">Pending</div>
          <div className="filter-chip">Verified</div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid gap-4"
      >
        {mockReports.map((report, idx) => (
          <motion.div 
            key={report.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card flex flex-col md:flex-row items-center justify-between gap-6 p-6 hover:border-primary/40 cursor-pointer"
          >
            <div className="flex items-center gap-6 w-full">
              <div className={`p-4 rounded-2xl ${getStatusColor(report.status).bg}`}>
                {getStatusIcon(report.status)}
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{report.type} Waste</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm opacity-60">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {report.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {report.date}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
              <span className={`status-badge ${getStatusColor(report.status).text} ${getStatusColor(report.status).chip}`}>
                {report.status}
              </span>
              <ChevronRight className="opacity-30" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        .filter-chip {
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-full, 999px);
          background: var(--surface);
          border: 1px solid var(--border);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .filter-chip.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        .filter-chip:hover:not(.active) {
          background: var(--border);
        }
        .status-badge {
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full, 999px);
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
}

function getStatusIcon(status) {
  switch (status) {
    case 'Verified': return <CheckCircle2 className="text-primary" />;
    case 'Pending': return <Clock className="text-accent" />;
    default: return <Tag className="text-secondary" />;
  }
}

function getStatusColor(status) {
  switch (status) {
    case 'Verified': return { bg: 'bg-primary/10', text: 'text-primary', chip: 'bg-primary/5' };
    case 'Pending': return { bg: 'bg-accent/10', text: 'text-accent', chip: 'bg-accent/5' };
    default: return { bg: 'bg-secondary/10', text: 'text-secondary', chip: 'bg-secondary/5' };
  }
}

export default MyReports;