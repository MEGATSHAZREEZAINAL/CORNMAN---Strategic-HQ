import React, { useState, useCallback } from 'react';
import type { GroundedGeneratorCardData } from '../types';
import { generateGroundedContent } from '../services/geminiService';
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import { AiButton, ComposerTextarea, PostButton } from './UI';
import { GlobeAltIcon } from './Icons';

interface GroundedGeneratorCardProps {
    data: GroundedGeneratorCardData;
    onSaveAsProject?: (title: string) => void;
}

export const GroundedGeneratorCard = ({ data, onSaveAsProject }: GroundedGeneratorCardProps): React.ReactNode => {
  const { title, description, buttonText, placeholder } = data;
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [sources, setSources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (!prompt) return;
    setIsLoading(true);
    setHasGenerated(false);
    setOutput('Mencari data terkini...');
    setSources([]);
    const { text, sources: newSources } = await generateGroundedContent(prompt);
    setOutput(text);
    if (newSources) {
        setSources(newSources);
    }
    setIsLoading(false);
    setHasGenerated(true);
  }, [prompt]);
  
  const handleSave = useCallback(() => {
    if (output && onSaveAsProject) {
        onSaveAsProject(output);
        setHasGenerated(false); 
    }
  }, [output, onSaveAsProject]);

  return (
    <Card>
      <CardContent>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <ComposerTextarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder={placeholder}
          className="min-h-[80px]"
        />
        <ComposerTextarea
          value={output}
          readOnly
          placeholder="Jawapan akan muncul di sini..."
          className="min-h-[120px]"
        />
        {sources.length > 0 && (
            <div className="mt-4">
                <h4 className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-2"><GlobeAltIcon className="w-4 h-4" /> SUMBER DARI WEB</h4>
                <div className="flex flex-col gap-2 text-xs">
                    {sources.map((source, index) => (
                        <a href={source.web.uri} target="_blank" rel="noopener noreferrer" key={index} className="text-blue-400 hover:underline truncate">
                           {source.web.title}
                        </a>
                    ))}
                </div>
            </div>
        )}
      </CardContent>
      <div className="flex flex-col gap-2">
        <AiButton onClick={handleGenerate} disabled={isLoading || !prompt}>
          {isLoading ? 'ANALYZING...' : buttonText}
        </AiButton>
        {hasGenerated && onSaveAsProject && !isLoading && (
             <PostButton onClick={handleSave}>
                ⊕ Jadikan Projek
             </PostButton>
        )}
      </div>
    </Card>
  );
};
