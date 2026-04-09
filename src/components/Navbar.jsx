import { Link, useLocation } from "react-router-dom";
import { Leaf, LayoutGrid, Send, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home", icon: null },
    { path: "/dashboard", label: "Dashboard", icon: <LayoutGrid size={18} /> },
    { path: "/report", label: "Report", icon: <Send size={18} /> }
  ];

  return (
    <nav className={`navbar-glass ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container h-20 flex justify-between items-center">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-primary-bg text-primary group-hover:scale-110 transition-transform">
            <Leaf size={24} strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-bold font-heading hidden sm:block">
            EcoTrack
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`nav-link flex items-center gap-2 ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.icon && <span className="text-muted icon-wrapper">{link.icon}</span>}
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
          
          <div className="w-px h-6 bg-border"></div>

          <Link to="/login" className="btn btn-primary">
            <User size={18} />
            <span>Sign In</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full glass-panel border-t-0 rounded-t-none shadow-xl flex flex-col p-4 gap-4 animate-in">
          {navLinks.map((link) => (
             <Link 
              key={link.path} 
              to={link.path} 
              className={`flex items-center gap-3 p-3 rounded-lg ${location.pathname === link.path ? 'bg-primary-bg text-primary font-medium' : 'text-foreground hover:bg-surface-hover'}`}
            >
              {link.icon || <Leaf size={18} className="text-muted" />}
              <span>{link.label}</span>
            </Link>
          ))}
          <div className="h-px w-full bg-border my-2"></div>
          <Link to="/login" className="btn btn-primary w-full justify-center">
            <User size={18} />
            <span>Sign In</span>
          </Link>
        </div>
      )}

      <style>{`
        .navbar-glass {
          padding-left: 0;
          padding-right: 0;
        }
        .navbar-glass.scrolled {
          background: var(--surface);
          box-shadow: var(--shadow-md);
        }
        .nav-link {
          font-weight: 500;
          color: var(--muted);
          position: relative;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--foreground);
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -28px;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--primary);
          border-radius: 3px 3px 0 0;
        }
        .nav-link.active .icon-wrapper {
          color: var(--primary);
        }
        .font-heading {
          font-family: 'Outfit', sans-serif;
        }
        
        /* Tailwind Fallback Utility Classes */
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .justify-center { justify-content: center; }
        .gap-2 { gap: 0.5rem; }
        .gap-3 { gap: 0.75rem; }
        .gap-4 { gap: 1rem; }
        .gap-6 { gap: 1.5rem; }
        .gap-8 { gap: 2rem; }
        .h-20 { height: 5rem; }
        .h-px { height: 1px; }
        .w-px { width: 1px; }
        .w-full { width: 100%; }
        .p-2 { padding: 0.5rem; }
        .p-3 { padding: 0.75rem; }
        .p-4 { padding: 1rem; }
        .my-2 { margin-top: 0.5rem; margin-bottom: 0.5rem; }
        .hidden { display: none; }
        .absolute { position: absolute; }
        .top-20 { top: 5rem; }
        .left-0 { left: 0; }
        .rounded-xl { border-radius: var(--radius-xl); }
        .rounded-lg { border-radius: var(--radius-lg); }
        .rounded-t-none { border-top-left-radius: 0; border-top-right-radius: 0; }
        .bg-border { background-color: var(--border); }
        .bg-primary-bg { background-color: var(--primary-bg); }
        .text-primary { color: var(--primary); }
        .text-foreground { color: var(--foreground); }
        .text-2xl { font-size: 1.5rem; line-height: 2rem; }
        .font-bold { font-weight: 700; }
        .font-medium { font-weight: 500; }
        .flex-col { flex-direction: column; }
        .shadow-xl { box-shadow: var(--shadow-xl); }
        .border-t-0 { border-top-width: 0; }
        .transition-transform { transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1); }
        
        /* Media Queries */
        @media (min-width: 640px) {
          .sm\\:block { display: block; }
        }
        @media (min-width: 768px) {
          .md\\:flex { display: flex; }
          .md\\:hidden { display: none; }
        }
        
        /* Interactive States */
        .group:hover .group-hover\\:scale-110 { transform: scale(1.1); }
        .hover\\:bg-surface-hover:hover { background-color: var(--surface-hover); }
        
        /* Animation */
        .animate-in { animation: animateIn 0.2s ease-out forwards; }
        @keyframes animateIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;