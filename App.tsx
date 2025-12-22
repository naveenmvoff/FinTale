import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import ProblemSolution from './components/ProblemSolution';
import Features from './components/Features';
import Audience from './components/Audience';
import Impact from './components/Impact';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { Analytics } from "@vercel/analytics/react"

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <div className="-mt-20 md:-mt-32 relative z-20 px-4">
          <VideoSection />
        </div>
        <ProblemSolution />
        <Features />
        <Audience />
        <Impact />
        <CTA />
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;