import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import { AiButton } from './UI';
import { 
  QrCodeIcon, 
  DocumentTextIcon, 
  CheckCircleIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  CommandLineIcon,
  BoltIcon,
  ShieldCheckIcon,
  CogIcon
} from './Icons';

interface SystemHandoverAdvancedProps {
  isBotConnected: boolean;
  onConnect: () => void;
}

interface BotFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: 'active' | 'beta' | 'coming-soon';
}

const botFeatures: BotFeature[] = [
  {
    icon: <ChatBubbleLeftRightIcon className="w-5 h-5" />,
    title: "AI Natural Language",
    description: "Understands Malay, English & Chinese naturally",
    status: 'active'
  },
  {
    icon: <ChartBarIcon className="w-5 h-5" />,
    title: "Visual Analytics",
    description: "Charts & graphs sent directly to WhatsApp",
    status: 'active'
  },
  {
    icon: <BoltIcon className="w-5 h-5" />,
    title: "Auto-Reordering",
    description: "Smart stock replenishment based on AI predictions",
    status: 'beta'
  },
  {
    icon: <ShieldCheckIcon className="w-5 h-5" />,
    title: "Payment Gateway",
    description: "Accept payments directly via WhatsApp",
    status: 'coming-soon'
  }
];

const CommandExample = ({ command, response }: { command: string; response: string }) => (
  <div className="mb-4">
    <div className="bg-green-900/30 text-green-400 p-2 rounded-t text-sm font-mono">
      YOU: {command}
    </div>
    <div className="bg-gray-800 text-gray-300 p-2 rounded-b text-sm">
      BOT: {response}
    </div>
  </div>
);

const AnimatedQRCode = () => {
  const [scanProgress, setScanProgress] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      <div className="bg-white p-2 rounded-md w-48 h-48 mx-auto flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            fill="black"
            d="M0 0h30v30H0z M10 10h10v10H10z M70 0h30v30H70z M80 10h10v10H80z M0 70h30v30H0z M10 80h10v10H10z M40 0h10v10H40z M60 0h10v10H60z M0 40h10v10H0z M0 60h10v10H0z M100 40h-10v10h10z M100 60h-10v10h10z M40 100h10v-10H40z M60 100h10v-10H60z M40 40h30v10H40z M40 60h10v10H40z M60 60h10v30H60z M80 40h10v20H80z M40 80h10v10H40z M80 80h20v20H80z"
          />
        </svg>
        {/* Scanning animation overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-green-400/20 to-transparent"
          style={{
            transform: `translateY(${scanProgress - 50}%)`,
            transition: 'none'
          }}
        />
      </div>
      <div className="text-center mt-2">
        <div className="w-48 mx-auto bg-gray-800 rounded-full h-2">
          <div 
            className="bg-green-400 h-full rounded-full transition-all duration-100"
            style={{ width: `${scanProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export const SystemHandoverAdvanced = ({
  isBotConnected,
  onConnect,
}: SystemHandoverAdvancedProps): React.ReactNode => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [activeTab, setActiveTab] = useState<'docs' | 'features' | 'examples'>('docs');

  const handleConnect = useCallback(() => {
    setIsConnecting(true);
    setTimeout(() => {
      onConnect();
      setIsConnecting(false);
    }, 3000);
  }, [onConnect]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardContent>
          <CardTitle>
            <div className="flex items-center gap-2">
              <DocumentTextIcon className="w-6 h-6" />
              <span>ADVANCED BOT DOCUMENTATION</span>
            </div>
          </CardTitle>
          <CardDescription>Next-gen WhatsApp bot with AI capabilities</CardDescription>
          
          {/* Tab Navigation */}
          <div className="flex gap-2 mt-4 mb-4">
            <button
              onClick={() => setActiveTab('docs')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                activeTab === 'docs' 
                  ? 'bg-[#39FF14] text-black' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                activeTab === 'features' 
                  ? 'bg-[#39FF14] text-black' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => setActiveTab('examples')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                activeTab === 'examples' 
                  ? 'bg-[#39FF14] text-black' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Examples
            </button>
          </div>

          <div className="bg-black p-4 rounded-lg text-sm text-gray-300 space-y-4 h-[380px] overflow-y-auto">
            {activeTab === 'docs' && (
              <>
                <div>
                  <h4 className="font-bold text-[#39FF14] mb-2">🚀 Next-Gen WhatsApp Bot</h4>
                  <p className="whitespace-pre-wrap">
                    Bot WhatsApp anda kini dilengkapi dengan AI yang memahami bahasa natural dalam Bahasa Melayu, English, dan 中文. 
                    Tidak perlu lagi menghafal command - just chat naturally!
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-[#39FF14] mb-2">🧠 AI-Powered Intelligence</h4>
                  <p>• <strong>Smart Predictions:</strong> Bot predicts when stock will run out</p>
                  <p>• <strong>Customer Insights:</strong> Analyzes buying patterns automatically</p>
                  <p>• <strong>Auto-Responses:</strong> Learns from your replies to handle common questions</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#39FF14] mb-2">📊 Visual Reports</h4>
                  <p>
                    Receive beautiful charts and graphs directly in WhatsApp. No need to open dashboard - 
                    everything at your fingertips!
                  </p>
                </div>
              </>
            )}

            {activeTab === 'features' && (
              <div className="space-y-3">
                {botFeatures.map((feature, index) => (
                  <div key={index} className="border border-gray-800 rounded-lg p-3 hover:border-gray-700 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="text-[#39FF14] mt-1">{feature.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-white">{feature.title}</h5>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            feature.status === 'active' ? 'bg-green-900 text-green-400' :
                            feature.status === 'beta' ? 'bg-yellow-900 text-yellow-400' :
                            'bg-gray-800 text-gray-500'
                          }`}>
                            {feature.status === 'active' ? 'ACTIVE' : 
                             feature.status === 'beta' ? 'BETA' : 'SOON'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="mt-4 p-3 bg-blue-900/20 border border-blue-800 rounded-lg">
                  <p className="text-sm text-blue-400">
                    <strong>💡 Pro Tip:</strong> Enable AI features in Settings → Bot Configuration → AI Mode
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'examples' && (
              <div>
                <h4 className="font-bold text-[#39FF14] mb-3">Natural Language Examples:</h4>
                <CommandExample 
                  command="Ada berapa banyak jagung lagi?"
                  response="📊 Stok Jagung: 15kg (75% penuh). Based on sales trend, will last ~5 days. Suggest reorder by Thursday."
                />
                <CommandExample 
                  command="Show me sales chart for this week"
                  response="📈 *Weekly Sales Report Generated* [Image: Bar chart showing daily sales] Total: RM 4,250 | Best day: Tuesday (RM 890)"
                />
                <CommandExample 
                  command="Customer mana paling banyak beli bulan ni?"
                  response="🏆 Top Customer - March 2024:\n1. Ahmad Ibrahim - 12 orders (RM 450)\n2. Siti Nurhaliza - 8 orders (RM 320)\n3. John Tan - 7 orders (RM 280)"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <CardTitle>
            <div className="flex items-center gap-2">
              <QrCodeIcon className="w-6 h-6" />
              <span>WHATSAPP BOT CONNECTION</span>
            </div>
          </CardTitle>
          <CardDescription>AI-powered business automation via WhatsApp</CardDescription>

          <div className="bg-black p-6 mt-4 rounded-lg text-center h-[420px] flex flex-col justify-center">
            {isBotConnected ? (
              <div className="flex flex-col items-center justify-center h-full">
                <CheckCircleIcon className="w-24 h-24 text-green-400 mb-4" />
                <h4 className="font-teko text-3xl text-green-400">BOT CONNECTED & ACTIVE</h4>
                <p className="text-gray-400 mb-2">
                  Active on <span className="font-mono">+60 11-3456 7890</span>
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    AI Engine: Online
                  </div>
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Response Time: 0.3s avg
                  </div>
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Messages Today: 127
                  </div>
                </div>
                <button className="mt-4 text-sm text-gray-500 hover:text-gray-400 transition-colors">
                  <CogIcon className="w-4 h-4 inline mr-1" />
                  Configure Bot Settings
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <p className="text-gray-400 mb-4">
                  Scan QR code to connect your AI-powered WhatsApp bot
                </p>
                <AnimatedQRCode />
                <AiButton onClick={handleConnect} disabled={isConnecting} className="mt-6">
                  {isConnecting ? 'CONNECTING BOT...' : 'CONNECT WHATSAPP BOT'}
                </AiButton>
                <div className="mt-4 text-xs text-gray-600 space-y-2">
                  <p className="text-center">
                    <strong>🚀 Production Ready:</strong> Deploy with Docker + Node.js backend
                  </p>
                  <p className="text-center text-gray-700">
                    Recommended: Use <code>whatsapp-web.js</code> or <code>Baileys</code> library
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};