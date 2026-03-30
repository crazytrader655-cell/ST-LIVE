import React, { useEffect, useRef, memo, useState } from 'react';

interface TradingViewWidgetProps {
  symbol: string;
  interval: string;
  theme?: 'light' | 'dark';
}

function TradingViewWidget({ symbol, interval, theme = 'dark' }: TradingViewWidgetProps) {
  const container = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!container.current) return;

    try {
      // Clear previous widget
      container.current.innerHTML = '';

      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "autosize": true,
        "symbol": symbol,
        "interval": interval,
        "timezone": "Etc/UTC",
        "theme": theme,
        "style": "1",
        "locale": "en",
        "enable_publishing": false,
        "allow_symbol_change": true,
        "calendar": false,
        "support_host": "https://www.tradingview.com"
      });
      
      script.onerror = () => {
        setError("Failed to load TradingView chart. Please check your connection.");
      };

      container.current.appendChild(script);
    } catch (err) {
      console.error("TradingView initialization error:", err);
      setError("An error occurred while loading the chart.");
    }
  }, [symbol, interval, theme]);

  if (error) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#0A0B0D] text-gray-500 p-4 text-center">
        <p className="text-sm font-mono uppercase tracking-widest">{error}</p>
      </div>
    );
  }

  return (
    <div className="tradingview-widget-container h-full w-full" ref={container}>
      <div className="tradingview-widget-container__widget h-full w-full"></div>
    </div>
  );
}

export default memo(TradingViewWidget);
