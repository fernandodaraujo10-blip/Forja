import React, { useEffect, useRef } from 'react';

interface AudioWaveformProps {
  isRecording: boolean;
}

export function AudioWaveform({ isRecording }: AudioWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRecording) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
      return;
    }

    const initAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const audioContext = new AudioContextClass();
        const analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaStreamSource(stream);

        source.connect(analyser);
        analyser.fftSize = 128; // Fewer bars for a cleaner look
        
        audioContextRef.current = audioContext;
        analyserRef.current = analyser;

        draw();
      } catch (err) {
        console.error("Erro ao acessar microfone para waveform:", err);
      }
    };

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas || !analyserRef.current) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const renderFrame = () => {
        analyserRef.current!.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const width = canvas.width;
        const height = canvas.height;
        const barPadding = 4;
        const totalBars = 24; // Fixed number of bars for symmetry
        const barWidth = (width / totalBars) - barPadding;
        
        // Draw bars from center outwards to create a "pulsing" wave look
        for (let i = 0; i < totalBars; i++) {
          // Map index to a value that's higher in the center
          const distFromCenter = Math.abs(i - totalBars / 2);
          const dataIndex = Math.floor((1 - (distFromCenter / (totalBars / 2))) * (bufferLength - 1));
          
          let rawValue = dataArray[dataIndex] || 0;
          if (rawValue < 20) rawValue = 20; // Minimum floor for "idle" wave
          
          // Smoothen and Scale
          let barHeight = (rawValue / 255) * height * 0.9;
          
          const x = i * (barWidth + barPadding);
          const y = (height - barHeight) / 2;

          // Multi-color gradient for a premium look
          const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
          gradient.addColorStop(0, 'rgba(212, 175, 55, 0.4)'); // Light Gold
          gradient.addColorStop(0.5, 'rgba(212, 175, 55, 1)'); // Full Gold
          gradient.addColorStop(1, 'rgba(212, 175, 55, 0.4)'); // Light Gold

          ctx.fillStyle = gradient;
          
          // Rounded bars for 
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(x, y, barWidth, barHeight, barWidth / 2);
          } else {
            ctx.rect(x, y, barWidth, barHeight);
          }
          ctx.fill();
        }

        animationFrameRef.current = requestAnimationFrame(renderFrame);
      };

      renderFrame();
    };

    initAudio();

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, [isRecording]);

  return (
    <div className="w-full h-32 flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        width={320} 
        height={100} 
        className="w-full max-w-[300px] h-24"
      />
    </div>
  );
}
