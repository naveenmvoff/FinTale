import React from 'react';
import Section from './ui/Section';
import Button from './ui/Button';
import { Mail } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <Section id="join" className="bg-brand-dark text-white rounded-3xl mx-4 md:mx-auto mb-12 max-w-6xl relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center py-12">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">We're Validating This Idea</h2>
        <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl">
            We are launching with a select group of early users and partners. 
            Be part of the movement to change financial education for the next generation.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Button variant="primary" className="bg-brand-green text-brand-dark hover:bg-green-400 shadow-none">
                Join Early Access
            </Button>
            <Button variant="outline" className="border-slate-500 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-white">
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
            </Button>
        </div>
      </div>
    </Section>
  );
};

export default CTA;