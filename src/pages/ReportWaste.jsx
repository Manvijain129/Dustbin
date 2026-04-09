import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Camera, UploadCloud, AlertCircle, CheckCircle } from "lucide-react";

function ReportWaste() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  if (isSubmitted) {
    return (
      <div className="container section-padding flex justify-center items-center h-[80vh]">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="card text-center max-w-md w-full"
          style={{ padding: '3rem' }}
        >
          <div className="flex justify-center mb-6">
            <CheckCircle size={64} className="text-primary" />
          </div>
          <h2 className="text-3xl mb-4 font-bold">Report Submitted!</h2>
          <p className="text-muted mb-8">Thank you for helping keep our environment clean. Authorities have been notified.</p>
          <button onClick={() => setIsSubmitted(false)} className="btn btn-primary w-full justify-center">
            Report Another Issue
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container section-padding">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl mb-3 font-bold">Report Waste Issue</h1>
          <p className="text-muted">Help us locate and resolve waste problems in your area.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="card"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Category Selection */}
            <div className="form-group">
              <label className="form-label">Category</label>
              <div className="grid-options">
                {["Plastic", "Organic", "Hazardous", "Electronic", "Construction", "Other"].map((cat) => (
                  <div key={cat} className="option-card">
                    <input type="radio" name="category" id={`cat-${cat}`} className="hidden-radio" />
                    <label htmlFor={`cat-${cat}`} className="option-label">
                      {cat}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Location input group */}
            <div className="form-group">
              <label className="form-label">Location</label>
              <div className="input-with-icon">
                <MapPin className="input-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="Enter precise location or let us detect it" 
                  className="form-input pl-10"
                  required
                />
                <button type="button" className="btn-location-detect">
                  Detect
                </button>
              </div>
            </div>

            {/* Image Upload */}
            <div className="form-group">
              <label className="form-label">Upload Evidence</label>
              <div className="upload-area">
                <UploadCloud size={40} className="text-muted mb-3" />
                <p className="font-medium mb-1">Drag & Drop images here</p>
                <p className="text-sm text-muted mb-4">or click to browse from your device</p>
                <div className="flex gap-4">
                  <button type="button" className="btn btn-secondary text-sm">
                    <Camera size={16} /> Take Photo
                  </button>
                  <button type="button" className="btn btn-secondary text-sm">
                    Browse Files
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description (Optional)</label>
              <textarea 
                className="form-input" 
                rows="4" 
                placeholder="Provide any additional details about the waste issue..."
              ></textarea>
            </div>

            {/* Warning Box */}
            <div className="warning-box">
              <AlertCircle className="text-accent" size={24} />
              <div>
                <h4 className="font-bold text-sm mb-1">Verify Your Report</h4>
                <p className="text-xs text-muted">False reports may lead to warning strikes on your account. Ensure all information is accurate.</p>
              </div>
            </div>

            <button 
              type="submit" 
              className={`btn btn-primary w-full justify-center mt-4 ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </button>
          </form>
        </motion.div>
      </div>

      <style>{`
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .form-label { font-weight: 600; font-size: 0.95rem; color: var(--foreground); }
        .form-input { width: 100%; padding: 0.875rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--background); color: var(--foreground); font-family: inherit; font-size: 1rem; transition: all var(--transition-fast); }
        .form-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1); }
        .input-with-icon { position: relative; display: flex; align-items: center; }
        .input-icon { position: absolute; left: 1rem; color: var(--muted); }
        .pl-10 { padding-left: 2.75rem; }
        .btn-location-detect { position: absolute; right: 0.5rem; padding: 0.4rem 0.8rem; background: var(--surface-hover); border-radius: var(--radius-sm); font-size: 0.875rem; font-weight: 500; }
        .btn-location-detect:hover { background: var(--border); }
        .grid-options { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.75rem; }
        .hidden-radio { display: none; }
        .option-label { display: flex; align-items: center; justify-content: center; padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-md); cursor: pointer; font-size: 0.875rem; font-weight: 500; transition: all var(--transition-fast); background: var(--surface); }
        .hidden-radio:checked + .option-label { background: var(--primary-bg); border-color: var(--primary); color: var(--primary); font-weight: 600; }
        .upload-area { border: 2px dashed var(--border); border-radius: var(--radius-md); padding: 2.5rem; display: flex; flex-direction: column; align-items: center; text-align: center; background: var(--surface-hover); transition: all var(--transition-fast); }
        .upload-area:hover { border-color: var(--primary-light); background: var(--background); }
        .warning-box { display: flex; align-items: flex-start; gap: 1rem; padding: 1rem; background: rgba(245, 158, 11, 0.1); border-left: 4px solid var(--accent); border-radius: var(--radius-md); margin-top: 0.5rem; }
        .loading { opacity: 0.8; cursor: not-allowed; }
        .w-full { width: 100%; }
        .max-w-2xl { max-width: 42rem; }
        .max-w-md { max-width: 28rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mb-10 { margin-bottom: 2.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-3 { margin-bottom: 0.75rem; }
        .mb-1 { margin-bottom: 0.25rem; }
        .mt-4 { margin-top: 1rem; }
        .text-center { text-align: center; }
        .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
        .text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
        .font-bold { font-weight: 700; }
        .font-medium { font-weight: 500; }
        .text-sm { font-size: 0.875rem; }
        .text-xs { font-size: 0.75rem; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-6 { gap: 1.5rem; }
        .gap-4 { gap: 1rem; }
        .justify-center { justify-content: center; }
        .items-center { align-items: center; }
        .h-\[80vh\] { height: 80vh; }
      `}</style>
    </div>
  );
}

export default ReportWaste;