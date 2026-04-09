import { motion } from "framer-motion";
import { ArrowRight, Recycle, ShieldCheck, Zap, BarChart3, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div variants={itemVariants} className="hero-content">
            <div className="badge">
              <span className="badge-dot"></span>
              EcoTrack v2.0 is Live
            </div>
            <h1 className="hero-title">
              Smart Waste <br />
              <span className="text-gradient">Management</span><br />
              For Cities.
            </h1>
            <p className="hero-subtitle">
              Join the movement towards a cleaner planet. EcoTrack uses AI-driven insights to help you manage, track, and recycle waste more efficiently than ever before.
            </p>
            <div className="hero-actions">
              <Link to="/report" className="btn btn-primary btn-lg group">
                <span>Report Waste Now</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/register" className="btn btn-secondary btn-lg">
                View Dashboard
              </Link>
            </div>
            
            {/* Trust Badges */}
            <div className="trust-indicators">
              <p className="text-sm text-muted font-medium mb-3" style={{ fontSize: "0.875rem", fontWeight: 600 }}>TRUSTED BY</p>
              <div className="trust-logos">
                <div className="trust-logo"><ShieldCheck size={24} /> <span>City Council</span></div>
                <div className="trust-logo"><Leaf size={24} /> <span>Green Earth</span></div>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="hero-visual">
            <div className="glass-panel image-mockup">
              <div className="mockup-header">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-body">
                <div className="mockup-sidebar">
                  <div className="mockup-item active"></div>
                  <div className="mockup-item"></div>
                  <div className="mockup-item"></div>
                </div>
                <div className="mockup-main">
                  <div className="mockup-card">
                    <div className="mockup-chart">
                      <div className="bar h-40"></div>
                      <div className="bar h-60"></div>
                      <div className="bar h-30"></div>
                      <div className="bar h-80"></div>
                      <div className="bar h-50"></div>
                    </div>
                  </div>
                  <div className="mockup-stats">
                    <div className="mockup-stat-card"></div>
                    <div className="mockup-stat-card"></div>
                  </div>
                </div>
              </div>
              
              <div className="floating-card top-right">
                <div className="floating-icon"><Recycle size={20} className="text-primary"/></div>
                <div>
                  <p className="font-bold" style={{ fontWeight: 700 }}>2,450 kg</p>
                  <p className="text-xs text-muted" style={{ fontSize: "0.75rem" }}>Recycled Today</p>
                </div>
              </div>
              
              <div className="floating-card bottom-left">
                <div className="floating-icon"><Zap size={20} className="text-secondary"/></div>
                <div>
                  <p className="font-bold" style={{ fontWeight: 700 }}>Active</p>
                  <p className="text-xs text-muted" style={{ fontSize: "0.75rem" }}>AI Sorting</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-padding features-section">
        <div className="container">
          <motion.div variants={itemVariants} className="section-header">
            <h2 className="section-title">Why Choose EcoTrack?</h2>
            <p className="section-description">Smart features designed for a sustainable future. Empowering citizens and local authorities simultaneously.</p>
          </motion.div>
          
          <div className="features-grid">
            <FeatureCard 
              icon={<Zap className="text-accent" size={28} />}
              title="Real-time Tracking"
              description="Monitor your waste collection and recycling progress in real-time with our intuitive dashboard and instant notifications."
            />
            <FeatureCard 
              icon={<ShieldCheck className="text-primary" size={28} />}
              title="Verified Reports"
              description="Our system ensures every report is verified by local authorities to maintain transparency, trust, and accountability."
            />
            <FeatureCard 
              icon={<BarChart3 className="text-secondary" size={28} />}
              title="Data Analytics"
              description="Powerful insights and analytics to help authorities identify waste hotspots and optimize collection routes."
            />
            <FeatureCard 
              icon={<Recycle className="text-primary" size={28} />}
              title="Eco Rewards"
              description="Earn points for every verified report and redeem them for eco-friendly products and digital services."
            />
          </div>
        </div>
      </section>

      <style>{`
        .hero-section {
          padding: 8rem 0 4rem;
          min-height: 90vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .hero-section::before {
          content: '';
          position: absolute;
          top: -10%;
          right: -5%;
          width: 50vw;
          height: 50vw;
          border-radius: 50%;
          background: radial-gradient(circle, var(--primary-bg) 0%, transparent 70%);
          z-index: -1;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr; text-align: center; }
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--muted);
          margin-bottom: 2rem;
          box-shadow: var(--shadow-sm);
        }
        .badge-dot {
          width: 8px;
          height: 8px;
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--primary);
        }
        .hero-title {
          font-size: 4.5rem;
          letter-spacing: -0.02em;
          margin-bottom: 1.5rem;
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--muted);
          margin-bottom: 2.5rem;
          max-width: 90%;
        }
        @media (max-width: 992px) {
          .hero-subtitle { margin-left: auto; margin-right: auto; }
          .hero-actions { justify-content: center; }
          .trust-logos { justify-content: center; }
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }
        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.125rem;
        }
        .trust-logos {
          display: flex;
          gap: 2rem;
          color: var(--muted);
        }
        .trust-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          font-size: 1.1rem;
        }
        .hero-visual {
          position: relative;
          perspective: 1000px;
        }
        @media (max-width: 992px) {
          .hero-visual { padding: 2rem; }
        }
        .image-mockup {
          width: 100%;
          aspect-ratio: 4/3;
          background: var(--surface);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transform: rotateY(-5deg) rotateX(5deg);
          transition: transform 0.5s ease;
        }
        .image-mockup:hover { transform: rotateY(0deg) rotateX(0deg); }
        .mockup-header {
          display: flex;
          gap: 6px;
          padding: 1rem;
          border-bottom: 1px solid var(--border);
          background: var(--background);
        }
        .mockup-dot { width: 12px; height: 12px; border-radius: 50%; }
        .mockup-dot.red { background: #ff5f56; }
        .mockup-dot.yellow { background: #ffbd2e; }
        .mockup-dot.green { background: #27c93f; }
        .mockup-body { flex: 1; display: flex; padding: 1rem; gap: 1rem; background: var(--surface-hover); }
        .mockup-sidebar { width: 80px; display: flex; flex-direction: column; gap: 0.5rem; }
        .mockup-item { height: 24px; border-radius: 4px; background: var(--border); }
        .mockup-item.active { background: var(--primary-bg); }
        .mockup-main { flex: 1; display: flex; flex-direction: column; gap: 1rem; }
        .mockup-card { flex: 1; background: var(--background); border-radius: var(--radius-md); padding: 1rem; display: flex; align-items: flex-end; box-shadow: var(--shadow-sm); }
        .mockup-chart { display: flex; gap: 0.5rem; width: 100%; align-items: flex-end; height: 100%; }
        .bar { flex: 1; background: var(--primary-light); border-radius: 4px 4px 0 0; opacity: 0.6; }
        .bar.h-30 { height: 30%; }
        .bar.h-40 { height: 40%; }
        .bar.h-50 { height: 50%; }
        .bar.h-60 { height: 60%; }
        .bar.h-80 { height: 80%; background: var(--primary); opacity: 1; }
        .mockup-stats { display: flex; gap: 1rem; height: 60px; }
        .mockup-stat-card { flex: 1; background: var(--background); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
        .floating-card {
          position: absolute;
          background: var(--glass-bg);
          backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border);
          padding: 1rem;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: var(--shadow-lg);
          animation: float 6s ease-in-out infinite;
        }
        .floating-icon { width: 40px; height: 40px; border-radius: 50%; background: var(--surface); display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-sm); }
        .top-right { top: -20px; right: -20px; animation-delay: 0s; }
        .bottom-left { bottom: 20px; left: -30px; animation-delay: -3s; }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .features-section { background: var(--background); position: relative; }
        .section-header { text-align: center; margin-bottom: 4rem; max-width: 600px; margin-left: auto; margin-right: auto; }
        .section-title { font-size: 2.5rem; margin-bottom: 1rem; }
        .section-description { color: var(--muted); font-size: 1.125rem; }
        .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
        .group:hover .group-hover\\:translate-x-1 { transform: translateX(0.25rem); }
        .transition-transform { transition: transform var(--transition-normal); }
        .text-accent { color: var(--accent); }
      `}</style>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="card feature-card">
      <div className="feature-icon-wrapper">
        {icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      
      <style>{`
        .feature-card { display: flex; flex-direction: column; align-items: flex-start; height: 100%; border: 1px solid transparent; background: linear-gradient(var(--surface), var(--surface)) padding-box, linear-gradient(135deg, var(--border), transparent) border-box; }
        .feature-icon-wrapper { width: 60px; height: 60px; border-radius: var(--radius-lg); background: var(--primary-bg); display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; transition: transform var(--transition-normal); box-shadow: inset 0 0 0 1px rgba(5, 150, 105, 0.1); }
        .feature-card:hover .feature-icon-wrapper { transform: scale(1.1) rotate(5deg); }
        .feature-title { font-size: 1.25rem; margin-bottom: 1rem; }
        .feature-description { color: var(--muted); line-height: 1.6; }
      `}</style>
    </div>
  );
}

export default Home;