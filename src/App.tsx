import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Activity, Terminal, AlertCircle, CheckCircle2, Info, Bot } from 'lucide-react';

interface Log {
  id: string;
  timestamp: string;
  type: 'info' | 'error' | 'success' | 'warning' | 'system';
  message: string;
}

export default function App() {
  const [token, setToken] = useState('');
  const [apiRoot, setApiRoot] = useState('');
  const [status, setStatus] = useState<'stopped' | 'running'>('stopped');
  const [botInfo, setBotInfo] = useState<any>(null);
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(() => {
      fetchLogs();
      fetchStatus();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/status');
      if (!res.ok) return;
      const contentType = res.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) return;
      const data = await res.json();
      setStatus(data.status);
      setBotInfo(data.info);
    } catch (err) {
      console.error('Failed to fetch status', err);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/logs');
      if (!res.ok) return;
      const contentType = res.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) return;
      const data = await res.json();
      setLogs(data.reverse()); // Reverse to show oldest first for scrolling
    } catch (err) {
      console.error('Failed to fetch logs', err);
    }
  };

  const handleStart = async () => {
    if (!token) {
      setError('لطفاً توکن ربات را وارد کنید.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, appUrl: window.location.origin }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setStatus('running');
        setBotInfo(data.info);
        setToken(''); // Clear token for security
      }
    } catch (err: any) {
      setError('خطا در ارتباط با سرور.');
    } finally {
      setLoading(false);
    }
  };

  const handleStop = async () => {
    setLoading(true);
    try {
      await fetch('/api/stop', { method: 'POST' });
      setStatus('stopped');
      setBotInfo(null);
    } catch (err) {
      console.error('Failed to stop bot', err);
    } finally {
      setLoading(false);
    }
  };

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'info': return <Info className="w-4 h-4 text-blue-400" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'success': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case 'system': return <Activity className="w-4 h-4 text-purple-400" />;
      default: return <Terminal className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 font-sans" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-500/10 rounded-xl">
              <Bot className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-zinc-100">ربات دانلودر تلگرام</h1>
              <p className="text-zinc-400 text-sm mt-1">مدیریت و مانیتورینگ ربات دانلودر</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              {status === 'running' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${status === 'running' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            </span>
            <span className="text-sm font-medium text-zinc-300">
              {status === 'running' ? 'در حال اجرا' : 'متوقف شده'}
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Control Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-400" />
                کنترل پنل
              </h2>
              
              {status === 'stopped' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">توکن ربات (Bot Token)</label>
                    <input
                      type="password"
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                      placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-left"
                      dir="ltr"
                    />
                  </div>
                  {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}
                  <button
                    onClick={handleStart}
                    disabled={loading || !token}
                    className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 disabled:cursor-not-allowed text-white rounded-xl px-4 py-2.5 font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        شروع ربات
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {botInfo && (
                    <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 font-bold text-lg">
                          {botInfo.first_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-zinc-200">{botInfo.first_name}</p>
                          <p className="text-sm text-zinc-500" dir="ltr">@{botInfo.username}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <button
                    onClick={handleStop}
                    disabled={loading}
                    className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl px-4 py-2.5 font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                    ) : (
                      <>
                        <Square className="w-4 h-4" />
                        توقف ربات
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-indigo-400" />
                راهنما
              </h2>
              <ul className="space-y-3 text-sm text-zinc-400 list-disc list-inside">
                <li>ابتدا از طریق <span className="text-indigo-400" dir="ltr">@BotFather</span> در تلگرام یک ربات بسازید.</li>
                <li>توکن دریافتی را در کادر بالا وارد کنید.</li>
                <li>فایل‌های زیر ۵۰ مگابایت مستقیم در تلگرام آپلود و کش می‌شوند.</li>
                <li>فایل‌های بالای ۵۰ مگابایت (تا ۲ گیگابایت) روی سرور دانلود شده و <strong className="text-emerald-400">لینک دانلود مستقیم</strong> و با سرعت بالای آن در اختیار کاربر قرار می‌گیرد که تا ۲ ساعت فعال است.</li>
              </ul>
            </div>
          </div>

          {/* Logs Terminal */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[600px]">
              <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
                <h2 className="text-sm font-medium flex items-center gap-2 text-zinc-300">
                  <Terminal className="w-4 h-4" />
                  لاگ‌های سیستم
                </h2>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                </div>
              </div>
              <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2" dir="ltr">
                {logs.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-zinc-600">
                    در انتظار رویداد جدید...
                  </div>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-3 hover:bg-zinc-900/50 p-1.5 rounded transition-colors">
                      <span className="text-zinc-600 shrink-0">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                      <span className="shrink-0 mt-0.5">
                        {getLogIcon(log.type)}
                      </span>
                      <span className={`break-all ${
                        log.type === 'error' ? 'text-red-400' :
                        log.type === 'success' ? 'text-green-400' :
                        log.type === 'warning' ? 'text-yellow-400' :
                        log.type === 'system' ? 'text-purple-400' :
                        'text-zinc-300'
                      }`}>
                        {log.message}
                      </span>
                    </div>
                  ))
                )}
                <div ref={logsEndRef} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
