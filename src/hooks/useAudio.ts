'use client';

import { useJourneyStore } from '@/stores/journeyStore';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { isMusicPlaying, musicVolume, toggleMusic } = useJourneyStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Create audio element with a generated ambient tone
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();

    // We'll create a simple ambient pad sound
    const createAmbientPad = () => {
      const sampleRate = audioContext.sampleRate;
      const duration = 8; // 8 second loop
      const buffer = audioContext.createBuffer(2, sampleRate * duration, sampleRate);

      for (let channel = 0; channel < 2; channel++) {
        const data = buffer.getChannelData(channel);
        for (let i = 0; i < data.length; i++) {
          const t = i / sampleRate;
          // Gentle ambient pad: mix of low sine waves
          data[i] =
            Math.sin(2 * Math.PI * 220 * t) * 0.03 +
            Math.sin(2 * Math.PI * 277 * t) * 0.02 +
            Math.sin(2 * Math.PI * 330 * t) * 0.015 +
            Math.sin(2 * Math.PI * 440 * t) * 0.01 +
            // Add gentle modulation
            Math.sin(2 * Math.PI * 0.5 * t) * Math.sin(2 * Math.PI * 165 * t) * 0.02;
          // Smooth the loop points
          const fadeLen = sampleRate * 0.5;
          if (i < fadeLen) data[i] *= i / fadeLen;
          if (i > data.length - fadeLen) data[i] *= (data.length - i) / fadeLen;
        }
      }
      return buffer;
    };

    let source: AudioBufferSourceNode | null = null;
    let gainNode: GainNode | null = null;

    try {
      const buffer = createAmbientPad();
      source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      gainNode = audioContext.createGain();
      gainNode.gain.value = 0;

      source.connect(gainNode);
      gainNode.connect(audioContext.destination);
      source.start(0);

      // Store references for control
      audioRef.current = { gainNode, audioContext } as unknown as HTMLAudioElement;
      setTimeout(() => setIsReady(true), 0);
    } catch {
      console.log('Audio not supported');
    }

    return () => {
      try {
        source?.stop();
        audioContext.close();
      } catch {
        // ignore
      }
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    const { gainNode, audioContext } = audioRef.current as unknown as {
      gainNode: GainNode;
      audioContext: AudioContext;
    };

    if (isMusicPlaying) {
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }
      gainNode.gain.linearRampToValueAtTime(musicVolume * 0.5, audioContext.currentTime + 0.5);
    } else {
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5);
    }
  }, [isMusicPlaying, musicVolume]);

  const toggle = useCallback(() => {
    toggleMusic();
  }, [toggleMusic]);

  return { isPlaying: isMusicPlaying, toggle, isReady };
}
