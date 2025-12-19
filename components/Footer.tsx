import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="mb-4 md:mb-0">
            <h3 className="font-display font-bold text-2xl text-brand-dark">FinTale</h3>
            <p className="text-slate-500 text-sm mt-1">Built for kids. Designed for lifelong impact.</p>
        </div>
        
        <div className="flex flex-col items-center md:items-end">
            <a href="mailto:hello@fintale.edu" className="text-brand-blue hover:text-blue-700 font-medium transition-colors mb-2">
                hello@fintale.edu
            </a>
            <p className="text-slate-400 text-xs">
                © {new Date().getFullYear()} FinTale Education. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;