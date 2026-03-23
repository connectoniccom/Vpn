/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Globe, 
  Zap, 
  Activity, 
  ArrowUp, 
  ArrowDown, 
  Settings, 
  Menu, 
  Power,
  Terminal,
  ChevronDown,
  Lock,
  Wifi
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
type ConnectionStatus = 'disconnected' | 'connecting' | 'authenticating' | 'connected';

interface Server {
  id: string;
  name: string;
  country: string;
  flag: string;
  latency: number;
}

interface Tweak {
  id: string;
  name: string;
  protocol: string;
}

// --- Mock Data ---
const SERVERS: Server[] = [
  { id: 'us-1', name: 'USA - Premium 1', country: 'USA', flag: '🇺🇸', latency: 45 },
  { id: 'sg-1', name: 'Singapore - Gaming', country: 'Singapore', flag: '🇸🇬', latency: 12 },
  { id: 'de-1', name: 'Germany - Fast', country: 'Germany', flag: '🇩🇪', latency: 32 },
  { id: 'uk-1', name: 'UK - Secure', country: 'UK', flag: '🇬🇧', latency: 28 },
  { id: 'jp-1', name: 'Japan - Tokyo', country: 'Japan', flag: '🇯🇵', latency: 55 },
];

const TWEAKS: Tweak[] = [
  { id: 'ssh-direct', name: 'SSH Direct (Default)', protocol: 'SSH' },
  { id: 'ssl-payload', name: 'SSL + Payload (Fast)', protocol: 'SSL' },
  { id: 'ws-cdn', name: 'Websocket CDN (Cloudflare)', protocol: 'WS' },
  { id: 'udp-custom', name: 'UDP Custom (Gaming)', protocol: 'UDP' },
  { id: 'udp-pro', name: 'UDP Pro (Ultra Fast)', protocol: 'UDP' },
  { id: 'http-proxy', name: 'HTTP Proxy (Custom)', protocol: 'HTTP' },
  { id: 'dns-tunnel', name: 'SlowDNS (Free)', protocol: 'DNS' },
];

// --- Components ---

export default function App() {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [selectedServer, setSelectedServer] = useState<Server>(SERVERS[0]);
  const [selectedTweak, setSelectedTweak] = useState<Tweak>(TWEAKS[0]);
  const [logs, setLogs] = useState<string[]>(['[System] Ready to connect...']);
  const [stats, setStats] = useState({ up: 0, down: 0 });
  const [time, setTime] = useState(0);
  
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Connection Simulation
  const handleConnect = () => {
    if (status === 'connected') {
      setStatus('disconnected');
      addLog('[System] Disconnecting...');
      addLog('[System] Disconnected.');
      return;
    }

    setStatus('connecting');
    addLog(`[System] Connecting to ${selectedServer.name}...`);
    
    setTimeout(() => {
      setStatus('authenticating');
      addLog(`[Auth] Authenticating with ${selectedTweak.protocol} protocol...`);
      if (selectedTweak.protocol === 'UDP') {
        addLog('[UDP] Optimizing packet flow for low latency...');
        addLog('[UDP] Bypassing firewall via UDP custom port...');
      }
      
      setTimeout(() => {
        setStatus('connected');
        addLog('[System] Connection established successfully!');
        addLog(`[Network] Assigned IP: 104.21.78.${Math.floor(Math.random() * 255)}`);
      }, 1500);
    }, 1000);
  };

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [...prev, `[${timestamp}] ${msg}`]);
  };

  // Stats Simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'connected') {
      interval = setInterval(() => {
        setStats({
          up: Math.random() * 2.5,
          down: Math.random() * 15.2
        });
        setTime(prev => prev + 1);
      }, 1000);
    } else {
      setStats({ up: 0, down: 0 });
      setTime(0);
    }
    return () => clearInterval(interval);
  }, [status]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-[#0A0A0B] shadow-2xl border-x border-white/5">
      {/* Header */}
      <header className="p-6 flex items-center justify-between border-b border-white/5 bg-[#0F0F11]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <Shield className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">AM TUNNEL <span className="text-emerald-500">LITE</span></h1>
            <div className="flex items-center gap-1.5">
              <div className={cn(
                "w-2 h-2 rounded-full animate-pulse",
                status === 'connected' ? "bg-emerald-500" : "bg-zinc-600"
              )} />
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">
                {status.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Settings className="w-5 h-5 opacity-60" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Menu className="w-5 h-5 opacity-60" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        {/* Status Card */}
        <div className="glass rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity className="w-24 h-24" />
          </div>
          
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">Duration</p>
                <p className="text-3xl font-mono font-medium tracking-tighter">{formatTime(time)}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">Protocol</p>
                <div className="flex flex-col items-end">
                  <p className="text-sm font-mono text-emerald-500">{selectedTweak.protocol}</p>
                  {selectedTweak.protocol === 'UDP' && (
                    <span className="text-[8px] bg-emerald-500/20 text-emerald-500 px-1.5 py-0.5 rounded-full font-bold mt-1">LOW LATENCY</span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <ArrowDown className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <p className="text-[10px] uppercase opacity-40">Download</p>
                  <p className="text-sm font-mono">{stats.down.toFixed(1)} <span className="text-[10px] opacity-40">MB/s</span></p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <ArrowUp className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] uppercase opacity-40">Upload</p>
                  <p className="text-sm font-mono">{stats.up.toFixed(1)} <span className="text-[10px] opacity-40">MB/s</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selectors */}
        <div className="space-y-3">
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-1">Select Server</span>
            <div className="mt-1.5 relative">
              <select 
                value={selectedServer.id}
                onChange={(e) => setSelectedServer(SERVERS.find(s => s.id === e.target.value)!)}
                className="w-full glass rounded-xl py-4 px-12 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all cursor-pointer text-sm font-medium"
              >
                {SERVERS.map(server => (
                  <option key={server.id} value={server.id} className="bg-[#151518]">{server.flag} {server.name}</option>
                ))}
              </select>
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40 pointer-events-none" />
            </div>
          </label>

          <label className="block">
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-1">Payload / Tweak</span>
            <div className="mt-1.5 relative">
              <select 
                value={selectedTweak.id}
                onChange={(e) => setSelectedTweak(TWEAKS.find(t => t.id === e.target.value)!)}
                className="w-full glass rounded-xl py-4 px-12 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all cursor-pointer text-sm font-medium"
              >
                {TWEAKS.map(tweak => (
                  <option key={tweak.id} value={tweak.id} className="bg-[#151518]">{tweak.name}</option>
                ))}
              </select>
              <Zap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40 pointer-events-none" />
            </div>
          </label>
        </div>

        {/* Connect Button */}
        <div className="flex justify-center py-6">
          <button 
            onClick={handleConnect}
            className="relative group outline-none"
          >
            <div className={cn(
              "absolute -inset-4 rounded-full blur-2xl transition-all duration-500 opacity-20 group-hover:opacity-40",
              status === 'connected' ? "bg-red-500" : "bg-emerald-500"
            )} />
            
            <motion.div 
              whileTap={{ scale: 0.95 }}
              className={cn(
                "relative w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-500 shadow-2xl",
                status === 'connected' 
                  ? "bg-red-500/10 border-red-500/50 text-red-500" 
                  : "bg-emerald-500/10 border-emerald-500/50 text-emerald-500"
              )}
            >
              <Power className={cn(
                "w-10 h-10 mb-1 transition-transform duration-500",
                status === 'connecting' || status === 'authenticating' ? "animate-pulse scale-110" : ""
              )} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {status === 'connected' ? 'Stop' : 'Start'}
              </span>
            </motion.div>

            {/* Orbiting rings */}
            <AnimatePresence>
              {(status === 'connecting' || status === 'authenticating') && (
                <>
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
                    exit={{ scale: 2, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 border-2 border-emerald-500/30 rounded-full"
                  />
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.8, opacity: [0, 0.3, 0] }}
                    exit={{ scale: 2.5, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
                    className="absolute inset-0 border-2 border-emerald-500/20 rounded-full"
                  />
                </>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Logs Console */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 opacity-40">
              <Terminal className="w-3 h-3" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Connection Logs</span>
            </div>
            <button 
              onClick={() => setLogs(['[System] Logs cleared.'])}
              className="text-[10px] uppercase tracking-widest font-bold opacity-20 hover:opacity-60 transition-opacity"
            >
              Clear
            </button>
          </div>
          <div className="glass rounded-xl h-40 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed selection:bg-emerald-500/30">
            {logs.map((log, i) => (
              <div key={i} className={cn(
                "mb-1",
                log.includes('[System]') ? "text-emerald-500/80" : 
                log.includes('[Auth]') ? "text-blue-400/80" : "text-zinc-400"
              )}>
                {log}
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="p-4 border-t border-white/5 bg-[#0F0F11]/50">
        <div className="flex justify-around items-center opacity-40">
          <div className="flex flex-col items-center gap-1">
            <Lock className="w-4 h-4" />
            <span className="text-[8px] uppercase font-bold">Encrypted</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Wifi className="w-4 h-4" />
            <span className="text-[8px] uppercase font-bold">No-Log</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Activity className="w-4 h-4" />
            <span className="text-[8px] uppercase font-bold">Stable</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
