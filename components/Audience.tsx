import React from 'react';
import { Check } from 'lucide-react';
import Section from './ui/Section';

const Audience: React.FC = () => {
  return (
    <Section className="bg-brand-lightBlue/30 rounded-t-[3rem] mt-12">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">Who It's For</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto">
        {/* For Kids */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow opacity-20 rounded-bl-full"></div>
            <h3 className="font-display text-2xl font-bold text-brand-dark mb-6 flex items-center">
                <span className="mr-3 text-3xl">👧🏽</span> For Kids (8-14)
            </h3>
            <ul className="space-y-4">
                {[
                    "Fun, safe, and ad-free environment.",
                    "Easy to understand language.",
                    "No real money involved—safe to fail.",
                    "Characters they relate to."
                ].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700">
                        <span className="w-6 h-6 rounded-full bg-brand-yellow/30 text-yellow-700 flex items-center justify-center mr-3 text-sm">
                            <Check className="w-3 h-3" strokeWidth={4}/>
                        </span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        {/* For Parents */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue opacity-10 rounded-bl-full"></div>
            <h3 className="font-display text-2xl font-bold text-brand-dark mb-6 flex items-center">
                <span className="mr-3 text-3xl">🛡️</span> For Parents & Schools
            </h3>
            <ul className="space-y-4">
                {[
                    "Builds critical decision-making muscles.",
                    "Teaches spending, saving, and giving.",
                    "Screen time with a meaningful purpose.",
                    "Conversation starters for family dinner."
                ].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700">
                         <span className="w-6 h-6 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center mr-3 text-sm">
                            <Check className="w-3 h-3" strokeWidth={4}/>
                        </span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </Section>
  );
};

export default Audience;