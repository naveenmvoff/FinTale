import React from 'react';
import { Gamepad2, BookOpen, Lightbulb } from 'lucide-react';
import Section from './ui/Section';

const Features: React.FC = () => {
  const cards = [
    {
      icon: <Gamepad2 className="w-8 h-8 text-white" />,
      title: "Feels like a Game",
      desc: "Interactive mechanics keep them engaged, but the lessons stick for life.",
      color: "bg-brand-blue"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-white" />,
      title: "Learns through Stories",
      desc: "Narrative-driven learning provides context that math worksheets can't.",
      color: "bg-brand-yellow"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-white" />,
      title: "Teaches Real Thinking",
      desc: "Goes beyond 'save 10%'. Teaches opportunity cost, delay of gratification, and value.",
      color: "bg-brand-green"
    }
  ];

  return (
    <Section className="bg-gradient-to-b from-slate-50 to-white">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark">How It Feels</h2>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, idx) => (
          <div key={idx} className="group p-8 rounded-3xl bg-white shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl transition-all duration-300">
            <div className={`w-14 h-14 rounded-2xl ${card.color} flex items-center justify-center mb-6 shadow-md transform group-hover:scale-110 transition-transform`}>
              {card.icon}
            </div>
            <h3 className="font-display text-2xl font-bold text-brand-dark mb-3">{card.title}</h3>
            <p className="text-slate-600">{card.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Features;