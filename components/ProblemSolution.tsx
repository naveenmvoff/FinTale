import React from 'react';
import { XCircle, CheckCircle, ArrowRight } from 'lucide-react';
import Section from './ui/Section';

const ProblemSolution: React.FC = () => {
  return (
    <>
      {/* The Problem */}
      <Section className="bg-slate-50">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-6">
              Why Financial Education <br/><span className="text-brand-coral">Isn't Working</span> for Kids
            </h2>
            <div className="space-y-4">
              {[
                "Too boring: Textbooks don't engage digital natives.",
                "Too abstract: Interest rates and budgets feel meaningless.",
                "No real consequences: Mistakes on paper don't hurt.",
                "No emotional connection: It feels like homework, not life."
              ].map((item, idx) => (
                <div key={idx} className="flex items-start">
                  <XCircle className="w-6 h-6 text-brand-coral mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-lg font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
             {/* Illustration Placeholder */}
             <div className="relative w-64 h-64 md:w-80 md:h-80 bg-brand-coral/10 rounded-full flex items-center justify-center">
                <span className="text-6xl">😴</span>
                <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Reality</p>
                    <p className="font-bold text-brand-dark">"When can I go play?"</p>
                </div>
             </div>
          </div>
        </div>
      </Section>

      {/* The Solution */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-green font-bold tracking-wide uppercase text-sm">The Solution</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-dark mt-2 mb-6">
            Learn Money by <span className="text-brand-blue">Living the Story</span>
          </h2>
          <p className="text-xl text-slate-600 italic">"Every choice changes the story."</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              step: "1", 
              title: "Watch a Story", 
              desc: "Immersive animated scenarios that feel like their favorite shows.",
              icon: "📺" 
            },
            { 
              step: "2", 
              title: "Make a Decision", 
              desc: "Pause the action. Spend on the toy or save for the bike?",
              icon: "🤔" 
            },
            { 
              step: "3", 
              title: "See the Outcome", 
              desc: "Immediate feedback. See the joy of buying or the pride of saving.",
              icon: "✨" 
            }
          ].map((item, index) => (
            <div key={index} className="relative flex flex-col items-center text-center p-8 bg-slate-50 rounded-3xl border border-slate-100 transition-transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-3xl mb-6">
                {item.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-brand-dark mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-slate-300 z-10">
                  <ArrowRight className="w-8 h-8" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};

export default ProblemSolution;