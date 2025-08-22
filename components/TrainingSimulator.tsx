import React, { useState, useCallback, useRef, useEffect } from 'react';
import type { TrainingScenario } from '../types';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import { AiButton } from './UI';

const API_KEY = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_IS_NOT_SET" });

const SCENARIOS: TrainingScenario[] = [
    { id: 'supplier', title: 'Rundingan Pembekal', description: 'Berunding untuk mendapatkan harga bahan mentah yang lebih rendah.', systemPrompt: 'You are a tough but fair supplier from Kuala Lumpur. Your name is Mr. Tan. The user wants to buy corn from you but wants a lower price. Your current price is RM5 per kg. Be firm but open to a good deal if the user provides a good reason (e.g., bulk order). Keep your responses short and in Bahasa Melayu.' },
    { id: 'customer', title: 'Pelanggan Tidak Puas Hati', description: 'Urus pelanggan yang marah tentang kualiti produk.', systemPrompt: 'You are an angry customer. You bought a cup of CORNMAN corn, and it was too salty. You are very disappointed. You are communicating via WhatsApp. Be demanding but calm down if the user handles the situation well (e.g., offers a sincere apology and a refund/replacement). Keep your responses short and in Bahasa Melayu.' },
    { id: 'investor', title: 'Pitch Pelabur', description: 'Bentangkan idea CORNMAN kepada pelabur berpotensi.', systemPrompt: 'You are a skeptical but interested investor. You have RM50,000 to invest. You are looking for a business with strong branding and growth potential. Ask the user tough questions about their business model, scalability, and marketing strategy. Keep your responses concise and professional, in Bahasa Melayu.' }
];

export const TrainingSimulator = (): React.ReactNode => {
    const [activeScenario, setActiveScenario] = useState<TrainingScenario | null>(null);
    const [history, setHistory] = useState<{ role: 'user' | 'model', text: string }[]>([]);
    const [chat, setChat] = useState<Chat | null>(null);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const startScenario = useCallback((scenario: TrainingScenario) => {
        if (!API_KEY) {
            setHistory([{ role: 'model', text: 'Ralat: API Key tidak ditetapkan.' }]);
            return;
        }
        setActiveScenario(scenario);
        setHistory([]);
        setIsLoading(true);
        const newChat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: scenario.systemPrompt
            }
        });
        setChat(newChat);
        // Start the conversation with a message from the AI
        newChat.sendMessage({ message: "Start the conversation." }).then((response: GenerateContentResponse) => {
            setHistory([{ role: 'model', text: response.text }]);
            setIsLoading(false);
        }).catch(err => {
            console.error(err);
            setHistory([{ role: 'model', text: 'Gagal memulakan sembang. Sila cuba lagi.' }]);
            setIsLoading(false);
        });
    }, []);

    const sendMessage = useCallback(async () => {
        if (!input.trim() || !chat || isLoading) return;
        
        const userMessage = { role: 'user' as const, text: input };
        setHistory(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response: GenerateContentResponse = await chat.sendMessage({ message: input });
            const modelMessage = { role: 'model' as const, text: response.text };
            setHistory(prev => [...prev, modelMessage]);
        } catch (err) {
            console.error(err);
            setHistory(prev => [...prev, {role: 'model', text: 'Maaf, berlaku ralat. Sila cuba lagi.'}]);
        }

        setIsLoading(false);

    }, [input, chat, isLoading]);

    return (
        <Card>
            <CardContent>
                <CardTitle>🧠 PUSAT SIMULASI STRATEGI</CardTitle>
                <CardDescription>Asah kemahiran anda dengan simulasi perbualan AI.</CardDescription>
                
                {!activeScenario ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        {SCENARIOS.map(s => (
                            <div key={s.id} className="bg-black p-4 rounded-lg flex flex-col">
                                <h4 className="font-bold text-white">{s.title}</h4>
                                <p className="text-sm text-gray-400 flex-grow">{s.description}</p>
                                <AiButton onClick={() => startScenario(s)} className="mt-4 !text-base">MULA SIMULASI</AiButton>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mt-4">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-bold text-[#39FF14]">{activeScenario.title}</h4>
                            <button onClick={() => setActiveScenario(null)} className="text-xs text-gray-400 hover:text-white">Tukar Senario</button>
                        </div>
                        <div className="bg-black p-4 rounded-lg h-80 overflow-y-auto flex flex-col gap-4">
                           {history.map((msg, i) => (
                               <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                   <div className={`p-2 rounded-lg text-sm max-w-[80%] ${msg.role === 'user' ? 'bg-[#39FF14] text-black' : 'bg-[#2a2a2a] text-white'}`}>
                                        {msg.text}
                                   </div>
                               </div>
                           ))}
                           {isLoading && <div className="text-center text-gray-500 animate-pulse">AI is typing...</div>}
                           <div ref={chatEndRef}></div>
                        </div>
                        <div className="flex gap-2 mt-2">
                           <input 
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyPress={e => e.key === 'Enter' && sendMessage()}
                                placeholder="Taip respon anda..."
                                className="bg-[#2a2a2a] border border-gray-600 text-white text-sm rounded-lg focus:ring-[#39FF14] focus:border-[#39FF14] block w-full p-2.5"
                                disabled={isLoading}
                           />
                           <AiButton onClick={sendMessage} disabled={isLoading || !input.trim()}>HANTAR</AiButton>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
