import { useEffect, useState } from "react";

const useMicrophoneVolume = (): number => {
  const [volume, setVolume] = useState<number>(0);

  useEffect(() => {
    let audioContext: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let mic: MediaStreamAudioSourceNode | null = null;
    let dataArray: Uint8Array;
    let rafId: number;

    const processVolume = () => {
      if (analyser && dataArray) {
        analyser.getByteFrequencyData(dataArray);
        const values = dataArray.reduce((a, b) => a + b, 0);
        const avg = values / dataArray.length;
        setVolume(avg / 256); // Normalize to 0–1
      }
      rafId = requestAnimationFrame(processVolume);
    };

    const startMic = async () => {
      try {
        const stream: MediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        mic = audioContext.createMediaStreamSource(stream);
        analyser.fftSize = 64;
        dataArray = new Uint8Array(analyser.frequencyBinCount);
        mic.connect(analyser);
        processVolume();
      } catch (err) {
        console.error("Microphone access error:", err);
      }
    };

    startMic();

    return () => {
      cancelAnimationFrame(rafId);
      analyser?.disconnect();
      mic?.disconnect();
      audioContext?.close();
    };
  }, []);

  return volume;
};

export default useMicrophoneVolume;
