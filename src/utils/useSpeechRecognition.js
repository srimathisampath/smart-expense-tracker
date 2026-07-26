import { useState, useRef, useEffect, useCallback } from 'react';

export function useSpeechRecognition({ onResult } = {}) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setSupported(false);
      return;
    }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = 'en-IN';
    rec.onresult = (e) => {
      const text = Array.from(e.results).map((r) => r[0].transcript).join('');
      onResultRef.current && onResultRef.current(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = (e) => {
      setListening(false);
      const messages = {
        'not-allowed': 'Microphone access was blocked. Allow the mic for this site in your browser settings.',
        'no-speech': "Didn't catch any speech — try again and speak right after tapping the mic.",
        'audio-capture': 'No microphone found on this device.',
        network: 'Network error reaching the speech service — check your connection.'
      };
      setError(messages[e.error] || `Speech recognition error: ${e.error}`);
    };
    recognitionRef.current = rec;
  }, []);

  const start = useCallback(async () => {
    if (!recognitionRef.current) return;
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
    } catch {
      setError('Microphone permission was denied. Allow mic access in your browser site settings and try again.');
      return;
    }
    setListening(true);
    recognitionRef.current.start();
  }, []);

  return { listening, supported, error, start };
}