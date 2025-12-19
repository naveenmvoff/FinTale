import React from 'react';
import Section from './ui/Section';

const Impact: React.FC = () => {
  return (
    <Section className="bg-white">
        <div className="max-w-4xl mx-auto text-center border-l-4 border-brand-blue pl-6 md:pl-10 py-4 bg-slate-50 rounded-r-2xl">
            <h2 className="font-display text-3xl font-bold text-brand-dark mb-4 text-left">Why This Matters</h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed text-left">
                Money habits start early. By age 7, many money habits are already set. 
                <span className="font-bold text-brand-blue"> FinTale</span> helps children understand consequences in a low-stakes environment before they face high-stakes reality. We aren't just teaching math; we're building <span className="italic">behavioral resilience</span>.
            </p>
        </div>
    </Section>
  );
};

export default Impact;