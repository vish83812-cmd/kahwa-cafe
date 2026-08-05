import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export const AudioAmbiencePlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const toggleAmbience = () => {
    if (isPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5);
        setTimeout(() => {
          audioCtxRef.current?.suspend();
          setIsPlaying(false);
        }, 500);
      }
    } else {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        // Create pink noise buffer for warm cafe rain / coffee steam sound
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
          output[i] *= 0.03; // Low soft volume
          b6 = white * 0.115926;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;

        // Filter for warm low-pass coffee shop resonance
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 450;

        const gain = ctx.createGain();
        gain.gain.value = 0.05; // Gentle volume

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start();
        noiseNodeRef.current = noise;
        gainNodeRef.current = gain;
      } else {
        audioCtxRef.current.resume();
        if (gainNodeRef.current) {
          gainNodeRef.current.gain.linearRampToValueAtTime(0.05, audioCtxRef.current.currentTime + 0.5);
        }
      }
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  return (
    <button
      onClick={toggleAmbience}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full border transition-all duration-300 shadow-2xl backdrop-blur-md ${
        isPlaying
          ? 'bg-[#2b0d10]/90 border-[#d4af37] text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.3)]'
          : 'bg-[#140e0a]/80 border-[#281a12] text-[#a8988b] hover:text-[#d4af37] hover:border-[#d4af37]/50'
      }`}
      title={isPlaying ? 'Pause Cafe Ambience' : 'Listen to Cafe Lounge Ambience'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 animate-pulse text-[#d4af37]" />
          <span className="text-xs font-medium tracking-wider uppercase font-sans-clean">Lounge Ambience On</span>
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-ping ml-1" />
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4" />
          <span className="text-xs font-medium tracking-wider uppercase font-sans-clean hidden sm:inline">Sound Ambience</span>
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]/70" />
        </>
      )}
    </button>
  );
};
