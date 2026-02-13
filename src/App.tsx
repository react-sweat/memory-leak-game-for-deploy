import { useState, useEffect } from 'react';

const API_URL = `http://${window.location.hostname}:3000`;

function App() {
  const [health, setHealth] = useState<number>(100);
  const [isDown, setIsDown] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [repairCooldown, setRepairCooldown] = useState<boolean>(false);

  const fetchStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/status`);
      const data = await response.json();
      setHealth(data.health);
      setIsDown(data.down);
    } catch (error) {
      console.error(error);
    }
  };

  const repairSystem = async () => {
    setLoading(true);
    setRepairCooldown(true);
    try {
      const response = await fetch(`${API_URL}/repair`, { method: 'POST' });
      const data = await response.json();
      setHealth(data.health);
      if (data.status !== "DOWN") {
        setIsDown(false);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setTimeout(() => setRepairCooldown(false), 1000);
    }
  };

  const resetSystem = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/reset`, { method: 'POST' });
      const data = await response.json();
      setHealth(data.health);
      setIsDown(data.down);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8 text-blue-400">The Memory Leak Crisis</h1>

      {isDown || health <= 0 ? (
        <div className="animate-pulse flex flex-col items-center">
          <h2 className="text-6xl font-black text-red-600 mb-4 tracking-widest">SYSTEM DOWN</h2>
          <p className="text-xl text-red-400 mb-8">Critical Failure Detected</p>
          <button
            onClick={resetSystem}
            disabled={loading}
            className="px-8 py-4 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold rounded-lg text-xl transition-colors shadow-[0_0_20px_rgba(22,163,74,0.5)]"
          >
            {loading ? 'Resetting...' : 'RESET SYSTEM (100%)'}
          </button>
        </div>
      ) : (
        <div className="w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700">
          <div className="flex justify-between items-end mb-2">
            <span className="text-gray-400 font-mono">Server Status: ONLINE</span>
            <span className={`text-2xl font-bold font-mono ${health > 30 ? 'text-green-400' : 'text-orange-500'}`}>
              {health}%
            </span>
          </div>

          <div className="w-full h-8 bg-gray-700 rounded-full overflow-hidden mb-8 border border-gray-600 relative">
            <div className="absolute inset-0 grid grid-cols-10 pointer-events-none">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="border-r border-gray-600/30 h-full"></div>
              ))}
            </div>
            <div
              className={`h-full transition-all duration-500 ease-out ${health > 30 ? 'bg-gradient-to-r from-green-500 to-emerald-400' : 'bg-gradient-to-r from-red-600 to-orange-500 animate-pulse'}`}
              style={{ width: `${health}%` }}
            ></div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={repairSystem}
              disabled={loading || repairCooldown}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold rounded-lg transition-all transform active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              {loading ? 'Patching...' : 'Repair (+5%)'}
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-gray-500 font-mono">
            PID: 8492 // MEM: LEAKING...
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
