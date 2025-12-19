import React, { useState } from 'react';
import { Play } from 'lucide-react';
import Section from './ui/Section';

const VideoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Section id="video-demo" className="bg-white rounded-3xl my-8 shadow-sm border border-slate-100">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-3">
          See How Kids Learn in Real Time
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Watch a short story where a child makes money decisions — and sees what happens next.
        </p>
      </div>

      <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-slate-900" style={{ height: '600px' }}>
        {!isPlaying ? (
          <div
            className="absolute inset-0 bg-slate-100 flex items-center justify-center cursor-pointer overflow-hidden"
            onClick={() => setIsPlaying(true)}
          >
            {/* Thumbnail Placeholder with a nice gradient/image representation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-green opacity-90"></div>

            {/* Overlay Pattern */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="relative z-10 flex flex-col items-center transform transition-transform duration-300 hover:scale-110">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 text-brand-blue">
                <Play className="w-8 h-8 md:w-10 md:h-10 fill-current ml-1" />
              </div>
              <span className="text-white font-bold text-lg tracking-wider">PLAY STORY</span>
            </div>
          </div>
        ) : (
          <iframe
            src="https://tubular-haupia-94db91.netlify.app/story.html"
            style={{ width: '100%', height: '100%', border: 0 }}
            allowFullScreen
          ></iframe>
        )}
      </div>
    </Section>
  );
};

export default VideoSection;