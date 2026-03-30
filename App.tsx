import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  LayoutDashboard, 
  Settings, 
  History, 
  MessageCircle, 
  Video, 
  ChevronRight,
  Search,
  Globe,
  Zap,
  ShieldCheck
} from 'lucide-react';
import TradingViewWidget from './components/TradingViewWidget';
import SignalPanel from './components/SignalPanel';
import ErrorBoundary from './components/ErrorBoundary';
import { cn } from './components/utils';

const MARKETS = [
  // Forex
  { id: 'EURUSD', name: 'EUR/USD', symbol: 'FX:EURUSD', category: 'Forex' },
  { id: 'GBPUSD', name: 'GBP/USD', symbol: 'FX:GBPUSD', category: 'Forex' },
  { id: 'USDJPY', name: 'USD/JPY', symbol: 'FX:USDJPY', category: 'Forex' },
  { id: 'AUDUSD', name: 'AUD/USD', symbol: 'FX:AUDUSD', category: 'Forex' },
  { id: 'USDCAD', name: 'USD/CAD', symbol: 'FX:USDCAD', category: 'Forex' },
  { id: 'USDCHF', name: 'USD/CHF', symbol: 'FX:USDCHF', category: 'Forex' },
  { id: 'NZDUSD', name: 'NZD/USD', symbol: 'FX:NZDUSD', category: 'Forex' },
  { id: 'EURGBP', name: 'EUR/GBP', symbol: 'FX:EURGBP', category: 'Forex' },
  { id: 'EURJPY', name: 'EUR/JPY', symbol: 'FX:EURJPY', category: 'Forex' },
  { id: 'GBPJPY', name: 'GBP/JPY', symbol: 'FX:GBPJPY', category: 'Forex' },
  { id: 'AUDJPY', name: 'AUD/JPY', symbol: 'FX:AUDJPY', category: 'Forex' },
  { id: 'CADJPY', name: 'CAD/JPY', symbol: 'FX:CADJPY', category: 'Forex' },
  { id: 'EURAUD', name: 'EUR/AUD', symbol: 'FX:EURAUD', category: 'Forex' },
  { id: 'GBPAUD', name: 'GBP/AUD', symbol: 'FX:GBPAUD', category: 'Forex' },
  
  // Crypto
  { id: 'BTCUSD', name: 'BTC/USD', symbol: 'BINANCE:BTCUSDT', category: 'Crypto' },
  { id: 'ETHUSD', name: 'ETH/USD', symbol: 'BINANCE:ETHUSDT', category: 'Crypto' },
  { id: 'SOLUSD', name: 'SOL/USD', symbol: 'BINANCE:SOLUSDT', category: 'Crypto' },
  { id: 'BNBUSD', name: 'BNB/USD', symbol: 'BINANCE:BNBUSDT', category: 'Crypto' },
  { id: 'XRPUSD', name: 'XRP/USD', symbol: 'BINANCE:XRPUSDT', category: 'Crypto' },
  { id: 'DOGEUSD', name: 'DOGE/USD', symbol: 'BINANCE:DOGEUSDT', category: 'Crypto' },
  { id: 'ADAUSD', name: 'ADA/USD', symbol: 'BINANCE:ADAUSDT', category: 'Crypto' },
  { id: 'DOTUSD', name: 'DOT/USD', symbol: 'BINANCE:DOTUSDT', category: 'Crypto' },
  { id: 'MATICUSD', name: 'MATIC/USD', symbol: 'BINANCE:MATICUSDT', category: 'Crypto' },
  
  // Commodities & Indices
  { id: 'GOLD', name: 'GOLD', symbol: 'OANDA:XAUUSD', category: 'Commodities' },
  { id: 'SILVER', name: 'SILVER', symbol: 'OANDA:XAGUSD', category: 'Commodities' },
  { id: 'OIL', name: 'CRUDE OIL', symbol: 'TVC:USOIL', category: 'Commodities' },
  { id: 'NATGAS', name: 'NATURAL GAS', symbol: 'TVC:NG1!', category: 'Commodities' },
  { id: 'US30', name: 'DOW JONES', symbol: 'CURRENCYCOM:US30', category: 'Indices' },
  { id: 'NAS100', name: 'NASDAQ 100', symbol: 'CURRENCYCOM:US100', category: 'Indices' },
  { id: 'SPX500', name: 'S&P 500', symbol: 'CURRENCYCOM:US500', category: 'Indices' },
  { id: 'GER30', name: 'DAX 30', symbol: 'CURRENCYCOM:DE30', category: 'Indices' },
  { id: 'UK100', name: 'FTSE 100', symbol: 'CURRENCYCOM:UK100', category: 'Indices' },
];

const TIMEFRAMES = ['1', '5', '15', '30', '60', 'D'];

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    
    window.addEventListener("resize", handleResize);
    handleResize();
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}

function MainApp() {
  const [selectedMarket, setSelectedMarket] = useState(MARKETS[0]);
  const [selectedInterval, setSelectedInterval] = useState('1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { width } = useWindowSize();
  const isMobile = width < 1024;

  const filteredMarkets = MARKETS.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen w-full bg-[#0A0B0D] text-white font-sans overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 bg-[#151619] border-r border-[#2A2B2E] transition-all duration-300 flex flex-col lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0 w-72" : "-translate-x-full lg:translate-x-0 lg:w-20"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-[#2A2B2E]">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20 shrink-0">
            <Zap size={20} className="text-white" />
          </div>
          {(isSidebarOpen || !isMobile) && (
            <span className={cn("font-black tracking-tighter text-lg whitespace-nowrap", !isSidebarOpen && "lg:hidden")}>
              ST LIVE SIGNAL
            </span>
          )}
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active isOpen={isSidebarOpen} />
          <NavItem icon={<BarChart3 size={20} />} label="Markets" isOpen={isSidebarOpen} />
          <NavItem icon={<History size={20} />} label="History" isOpen={isSidebarOpen} />
          <NavItem icon={<Settings size={20} />} label="Settings" isOpen={isSidebarOpen} />
          
          <div className="mt-6 mb-2 px-3">
            <p className={cn("text-[10px] font-mono text-gray-500 uppercase tracking-widest", !isSidebarOpen && "lg:hidden")}>Quick Select</p>
          </div>
          
          <div className="flex flex-col gap-1">
            {MARKETS.slice(0, 5).map(m => (
              <button
                key={m.id}
                onClick={() => {
                  setSelectedMarket(m);
                  if (isMobile) setIsSidebarOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 p-2.5 rounded-lg text-xs font-bold transition-all",
                  selectedMarket.id === m.id ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-300"
                )}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {(isSidebarOpen || !isMobile) && <span className={cn(!isSidebarOpen && "lg:hidden")}>{m.name}</span>}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-[#2A2B2E] flex flex-col gap-2">
          <a 
            href="https://t.me/+mbsmRbnQvIo3ZmE1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-[#1C1D21] hover:bg-[#2A2B2E] transition-colors"
          >
            <MessageCircle size={20} className="text-blue-400 shrink-0" />
            {(isSidebarOpen || !isMobile) && <span className={cn("text-xs font-bold", !isSidebarOpen && "lg:hidden")}>Telegram</span>}
          </a>
          <a 
            href="https://tiktok.com/@sizaan_3t1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-[#1C1D21] hover:bg-[#2A2B2E] transition-colors"
          >
            <Video size={20} className="text-pink-400 shrink-0" />
            {(isSidebarOpen || !isMobile) && <span className={cn("text-xs font-bold", !isSidebarOpen && "lg:hidden")}>TikTok</span>}
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-[#2A2B2E] bg-[#0A0B0D]/80 backdrop-blur-md flex items-center justify-between px-4 lg:px-6 z-30">
          <div className="flex items-center gap-3 lg:gap-6">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-[#151619] rounded-lg transition-colors lg:hidden"
            >
              <LayoutDashboard size={20} />
            </button>
            
            <div className="hidden sm:flex items-center gap-2 bg-[#151619] px-3 py-1.5 rounded-lg border border-[#2A2B2E]">
              <Globe size={14} className="text-gray-500" />
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Live</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-[#151619] rounded-lg p-1 border border-[#2A2B2E]">
                {TIMEFRAMES.map(tf => (
                  <button
                    key={tf}
                    onClick={() => setSelectedInterval(tf)}
                    className={cn(
                      "px-2 lg:px-3 py-1 rounded-md text-[9px] lg:text-[10px] font-bold transition-all",
                      selectedInterval === tf ? "bg-white text-black" : "text-gray-500 hover:text-white"
                    )}
                  >
                    {tf === 'D' ? '1D' : `${tf}M`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4">
            <div className="hidden xs:flex items-center gap-2 text-green-500 bg-green-500/10 px-2 lg:px-3 py-1.5 rounded-full border border-green-500/20">
              <ShieldCheck size={14} />
              <span className="text-[9px] font-bold uppercase tracking-wider">Verified</span>
            </div>
            <button 
              onClick={() => setShowAnalysis(!showAnalysis)}
              className={cn(
                "p-2 rounded-lg transition-all lg:hidden",
                showAnalysis ? "bg-blue-600 text-white" : "bg-[#151619] text-gray-400 border border-[#2A2B2E]"
              )}
            >
              <Zap size={20} />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
          {/* Chart Section */}
          <div className="flex-1 relative bg-black">
            <TradingViewWidget 
              symbol={selectedMarket.symbol} 
              interval={selectedInterval} 
            />
            
            {/* Market Search Overlay (Mobile Friendly) */}
            <div className="absolute top-4 left-4 right-4 lg:right-auto lg:w-64 flex flex-col gap-2 z-20">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors" size={14} />
                <input 
                  type="text"
                  placeholder="Search Market..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#151619]/90 backdrop-blur-md border border-[#2A2B2E] rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>

              {searchQuery && (
                <div className="bg-[#151619]/95 backdrop-blur-md border border-[#2A2B2E] rounded-xl max-h-64 overflow-y-auto shadow-2xl">
                  {filteredMarkets.length > 0 ? (
                    filteredMarkets.map(m => (
                      <button
                        key={m.id}
                        onClick={() => {
                          setSelectedMarket(m);
                          setSearchQuery('');
                        }}
                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-[#2A2B2E] last:border-0"
                      >
                        <div className="flex flex-col items-start">
                          <span className="text-xs font-bold">{m.name}</span>
                          <span className="text-[9px] text-gray-500 uppercase">{m.category}</span>
                        </div>
                        <ChevronRight size={14} className="text-gray-600" />
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-500">No markets found</div>
                  )}
                </div>
              )}

              {/* Quick Market Pills */}
              {!searchQuery && (
                <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
                  {MARKETS.slice(0, 8).map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMarket(m)}
                      className={cn(
                        "px-3 py-1.5 rounded-full border backdrop-blur-md transition-all flex items-center gap-2 shrink-0",
                        selectedMarket.id === m.id 
                          ? "bg-white text-black border-white" 
                          : "bg-[#151619]/80 text-gray-400 border-[#2A2B2E]"
                      )}
                    >
                      <span className="text-[10px] font-bold whitespace-nowrap">{m.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Analysis Panel (Responsive) */}
          <div className={cn(
            "fixed inset-x-0 bottom-0 z-40 bg-[#0A0B0D] border-t border-[#2A2B2E] transition-transform duration-300 lg:relative lg:translate-y-0 lg:w-96 lg:border-t-0 lg:border-l lg:flex lg:flex-col",
            showAnalysis ? "translate-y-0 h-[80vh]" : "translate-y-full lg:h-auto"
          )}>
            {/* Mobile Handle */}
            <div className="h-1.5 w-12 bg-[#2A2B2E] rounded-full mx-auto my-3 lg:hidden" onClick={() => setShowAnalysis(false)} />
            
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <h3 className="font-bold">Market Analysis</h3>
                <button onClick={() => setShowAnalysis(false)} className="text-gray-500 p-1">
                  <ChevronRight className="rotate-90" />
                </button>
              </div>

              <SignalPanel 
                symbol={selectedMarket.name} 
                interval={selectedInterval === 'D' ? '1D' : `${selectedInterval}M`} 
              />
              
              <div className="mt-8 space-y-4">
                <h3 className="text-[10px] font-mono uppercase tracking-widest text-gray-500">Market Overview: {selectedMarket.name}</h3>
                <div className="grid grid-cols-2 gap-3">
                  <StatCard label="Volatility" value="High" color="text-orange-500" />
                  <StatCard label="Trend" value="Bullish" color="text-green-500" />
                  <StatCard label="Volume" value="2.4B" />
                  <StatCard label="ATR" value="0.0012" />
                </div>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/20 mb-8">
                <h4 className="text-xs font-bold mb-2 flex items-center gap-2">
                  <Zap size={14} className="text-blue-400" />
                  Strategy Guide
                </h4>
                <p className="text-[10px] text-gray-400 leading-relaxed">
                  The MK System analyzes RSI divergence and Fibonacci levels. For {selectedMarket.name}, wait for the price to touch the Bollinger Band edge before entry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false, isOpen = true }: { icon: React.ReactNode, label: string, active?: boolean, isOpen?: boolean }) {
  return (
    <button className={cn(
      "flex items-center gap-4 p-3 rounded-xl transition-all group",
      active ? "bg-blue-600 text-white" : "text-gray-500 hover:text-white hover:bg-[#1C1D21]"
    )}>
      <span className={cn(active ? "text-white" : "group-hover:text-blue-400 transition-colors")}>
        {icon}
      </span>
      {isOpen && <span className="text-sm font-bold">{label}</span>}
    </button>
  );
}

function StatCard({ label, value, color = "text-white" }: { label: string, value: string, color?: string }) {
  return (
    <div className="bg-[#151619] p-3 rounded-xl border border-[#2A2B2E]">
      <p className="text-[9px] font-mono text-gray-500 uppercase mb-1">{label}</p>
      <p className={cn("text-sm font-bold", color)}>{value}</p>
    </div>
  );
}
