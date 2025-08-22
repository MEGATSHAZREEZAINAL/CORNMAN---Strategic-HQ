import React, { useState, useCallback } from 'react';
import type { VideoGeneratorCardData } from '../types';
import { generateVideo } from '../services/geminiService';
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import { AiButton, ComposerTextarea } from './UI';

export const VideoGeneratorCard = ({ title, description, buttonText, placeholder }: VideoGeneratorCardData): React.ReactNode => {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingMessage, setLoadingMessage] = useState('');

  const handleUpdate = (message: string) => {
    setLoadingMessage(message);
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt) {
      setError('Sila masukkan prom untuk menjana video.');
      return;
    }
    setIsLoading(true);
    setVideoUrl('');
    setError('');
    setLoadingMessage('Memulakan...');

    const result = await generateVideo(`${prompt}, cinematic, high quality, 4k`, handleUpdate);

    if (result.startsWith('blob:')) {
      setVideoUrl(result);
    } else {
      setError(result); // result is an error message
    }
    setIsLoading(false);
    setLoadingMessage('');
  }, [prompt]);

  return (
    <Card>
      <CardContent>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <div className="w-full aspect-video bg-black rounded-sm flex items-center justify-center my-4 border border-[#444]">
          {isLoading && <div className="text-center p-4"><p className="text-gray-400 animate-pulse text-lg mb-2">Menjana Video...</p><p className="text-sm text-[#39FF14]">{loadingMessage}</p></div>}
          {error && <p className="text-red-500 text-sm p-4 text-center">{error}</p>}
          {videoUrl && !isLoading && <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover rounded-sm" />}
          {!isLoading && !videoUrl && !error && <p className="text-gray-600 text-xs text-center p-4">Video akan muncul di sini</p>}
        </div>
        <ComposerTextarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={placeholder}
          className="mt-0 min-h-[100px]"
        />
      </CardContent>
      <div>
        <AiButton onClick={handleGenerate} disabled={isLoading}>
          {isLoading ? 'GENERATING...' : buttonText}
        </AiButton>
      </div>
    </Card>
  );
};
