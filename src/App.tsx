import { useState, useEffect } from 'react';
import ramStick from './assets/ram-stick.png';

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
    <div className="min-h-screen bg-black text-[#00FF00] font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="scanline pointer-events-none"></div>

      <h1 className="text-4xl font-bold mb-8 hacker-glow animate-pulse tracking-tighter">
        &gt; MEMORY_LEAK_CRISIS_V1.0.5
      </h1>

      {isDown || health <= 0 ? (
        <div className="flicker flex flex-col items-center bg-black p-10 hacker-border rounded-none">
          <h2 className="text-6xl font-black text-red-600 mb-4 tracking-widest hacker-glow-red">SYSTEM_HALTED</h2>
          <p className="text-xl text-red-400 mb-8">&gt;&gt; SEGMENTATION_FAULT_DETECTED</p>
          <button
            onClick={resetSystem}
            disabled={loading}
            className="px-8 py-4 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-black disabled:opacity-50 font-bold transition-all shadow-[0_0_15px_rgba(220,38,38,0.5)]"
          >
            {loading ? 'REBOOTING...' : 'REBOOT_CORE'}
          </button>
        </div>
      ) : (
        <div className="w-full max-w-2xl bg-black p-8 rounded-none border-2 border-[#00FF00] shadow-[0_0_20px_rgba(0,255,0,0.1)] relative">
          <div className="flex justify-between items-end mb-4 overflow-hidden">
            <span className="text-[#00FF00] hacker-glow text-sm">STATE: LEAKING_RESOURCES</span>
            <div className="text-right">
              <span className={`text-4xl font-bold ${health > 30 ? 'text-[#00FF00]' : 'text-orange-500 hacker-glow'}`}>
                {health}%
              </span>
              <div className="text-[10px] text-green-800">MEM_CAPACITY_REMAINING</div>
            </div>
          </div>

          {/* RAM Stick Progress Bar */}
          <div className="w-full h-24 mb-10 border border-green-900 bg-gray-950/20 relative flex items-center p-2 overflow-hidden">
            <div
              className="h-full transition-all duration-1000 ease-in-out relative flex items-center"
              style={{ width: `${health}%`, overflow: 'hidden' }}
            >
              <img
                src={ramStick}
                alt="RAM Stick"
                className="h-full min-w-[600px] object-left object-contain"
                style={{
                  filter: health > 30 ? 'drop-shadow(0 0 5px #00FF00)' : 'drop-shadow(0 0 5px #ff4400) hue-rotate(300deg)'
                }}
              />
            </div>
            <div className="absolute inset-0 border border-green-500/20 pointer-events-none"></div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={repairSystem}
              disabled={loading || repairCooldown}
              className="w-full py-4 border-2 border-[#00FF00] text-[#00FF00] hover:bg-[#00FF00] hover:text-black disabled:opacity-50 font-bold transition-all transform active:scale-[0.98] shadow-[0_0_10px_rgba(0,255,0,0.2)] flex items-center justify-center gap-2"
            >
              <span className="text-xl">&gt;</span>
              {loading ? 'EXECUTING_PATCH...' : 'ALLOCATE_FIX_PATCH (+5%)'}
            </button>

            <div className="grid grid-cols-2 gap-2 text-[10px] text-green-900 mt-4 border-t border-green-900 pt-4">
              <div>ADDR: 0x7FFF5FBFF</div>
              <div>CPU: BUSY_98%</div>
              <div>TEMP: 82°C</div>
              <div>FAN: MAX_RPM</div>
            </div>
          </div>

          <div className="absolute top-0 right-0 p-1 text-[8px] text-green-900 bg-green-950/20">
            SECURE_SHELL_ACTIVE
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
