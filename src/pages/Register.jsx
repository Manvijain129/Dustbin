import { Link } from "react-router-dom";
import { Leaf, Mail, Lock, User as UserIcon } from "lucide-react";
import { motion } from "framer-motion";

function Register() {
  return (
    <div className="container min-h-[80vh] flex items-center justify-center py-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="card w-full max-w-md p-8"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-bg text-primary rounded-xl mb-4">
            <Leaf size={24} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold mb-2">Create Account</h1>
          <p className="text-muted">Join the EcoTrack community today.</p>
        </div>

        <form className="flex flex-col gap-5">
          <div className="auth-group">
            <label className="auth-label">Full Name</label>
            <div className="auth-input-wrapper">
              <UserIcon className="auth-icon text-muted" size={18} />
              <input type="text" placeholder="John Doe" className="auth-input" required />
            </div>
          </div>
          
          <div className="auth-group">
            <label className="auth-label">Email Address</label>
            <div className="auth-input-wrapper">
              <Mail className="auth-icon text-muted" size={18} />
              <input type="email" placeholder="you@example.com" className="auth-input" required />
            </div>
          </div>

          <div className="auth-group">
            <label className="auth-label">Password</label>
            <div className="auth-input-wrapper">
              <Lock className="auth-icon text-muted" size={18} />
              <input type="password" placeholder="••••••••" className="auth-input" required />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-2">
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </div>
      </motion.div>

      <style>{`
        .min-h-\\[80vh\\] { min-height: 80vh; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .py-10 { padding-top: 2.5rem; padding-bottom: 2.5rem; }
        .w-full { width: 100%; }
        .max-w-md { max-width: 28rem; }
        .p-8 { padding: 2rem !important; }
        .text-center { text-align: center; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mt-2 { margin-top: 0.5rem; }
        .mt-6 { margin-top: 1.5rem; }
        .gap-5 { gap: 1.25rem; }
        .inline-flex { display: inline-flex; }
        .w-12 { width: 3rem; }
        .h-12 { height: 3rem; }
        .text-2xl { font-size: 1.5rem; line-height: 2rem; }
        .font-bold { font-weight: 700; }
        .text-sm { font-size: 0.875rem; }
        .font-medium { font-weight: 500; }
        .hover\\:underline:hover { text-decoration: underline; }
        
        .auth-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .auth-label { font-size: 0.875rem; font-weight: 600; color: var(--foreground); display: block; }
        .auth-input-wrapper { position: relative; display: flex; align-items: center; }
        .auth-icon { position: absolute; left: 1rem; pointer-events: none; }
        .auth-input { width: 100%; padding: 0.75rem 1rem 0.75rem 2.75rem; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--background); color: var(--foreground); font-family: inherit; font-size: 0.95rem; transition: all var(--transition-fast); }
        .auth-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1); }
      `}</style>
    </div>
  );
}

export default Register;