import React from 'react';
import { PlayCircle, ArrowRight } from 'lucide-react';
import Button from './ui/Button';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-yellow opacity-10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-green opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-brand-blue text-sm font-semibold tracking-wide uppercase">
          Reimagining Financial Literacy
        </span>
        
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-brand-dark mb-6 leading-tight">
          Teaching Kids Money <br className="hidden md:block" />
          Through <span className="text-brand-blue">Choices</span>, Not Lectures
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          A story-driven fintech education experience where children learn by deciding. 
          No boring lessons—just real consequences in a safe world.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="#video-demo" variant="primary" className="w-full sm:w-auto">
            <PlayCircle className="w-5 h-5 mr-2" />
            Watch the Experience
          </Button>
          <Button href="#join" variant="outline" className="w-full sm:w-auto">
            Join Early Access
          </Button>
        </div>

        {/* Social Proof / Trust Indicators */}
        <div className="mt-12 pt-8 border-t border-slate-200/60 flex flex-col items-center">
            <p className="text-sm text-slate-500 font-medium mb-4">DESIGNED WITH EXPERTS IN</p>
            <div className="flex gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
                <span className="font-display font-bold text-slate-400">Education</span>
                <span className="font-display font-bold text-slate-400">Child Psychology</span>
                <span className="font-display font-bold text-slate-400">Fintech</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;