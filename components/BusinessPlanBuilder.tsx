import React, { useState, useCallback } from 'react';
import { generateGeminiContent } from '../services/geminiService';
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import { AiButton, ComposerTextarea } from './UI';
import { BASE_PROMPT } from '../constants';

export const BusinessPlanBuilder = (): React.ReactNode => {
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState('');

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setOutput('AI sedang merangka pelan perniagaan anda...');
    const prompt = `
        ${BASE_PROMPT}
        You are a business plan consultant. Based on the CORNMAN brand identity and the user's additional notes below, generate a concise, one-page business plan.

        The plan should include these sections:
        1.  **Executive Summary:** A brief overview of the business.
        2.  **Products/Services:** Describe the core offerings.
        3.  **Target Market:** Detail the customer persona.
        4.  **Marketing & Sales Strategy:** How to reach the target market.
        5.  **Financial Projections:** A simple, high-level projection for the first year.

        User's additional notes:
        ---
        ${userInput || 'Tiada nota tambahan.'}
        ---

        Generate the plan in Bahasa Melayu using clear headings and bullet points.
    `;
    const result = await generateGeminiContent(prompt);
    setOutput(result);
    setIsLoading(false);
  }, [userInput]);

  return (
    <Card>
      <CardContent>
        <CardTitle>📝 PEMBINA RANCANGAN PERNIAGAAN</CardTitle>
        <CardDescription>Jana draf rancangan perniagaan satu muka surat untuk CORNMAN.</CardDescription>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Nota Tambahan (Pilihan)</label>
                 <ComposerTextarea
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    placeholder="Cth: Saya merancang untuk membuka kiosk kedua di Bangsar dalam 6 bulan. Fokus pada kolaborasi dengan jenama fesyen tempatan."
                    className="min-h-[300px] mt-0"
                />
            </div>
             <div>
                <label className="text-sm text-gray-400 mb-2 block">Hasil Rancangan Perniagaan</label>
                 <ComposerTextarea
                    value={output}
                    readOnly
                    placeholder="Pelan perniagaan anda akan muncul di sini..."
                    className="min-h-[300px] mt-0"
                />
            </div>
        </div>
      </CardContent>
      <AiButton onClick={handleGenerate} disabled={isLoading} className="mt-4">
        {isLoading ? 'GENERATING...' : '✨ JANA RANCANGAN PERNIAGAAN'}
      </AiButton>
    </Card>
  );
};
