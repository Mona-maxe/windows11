import React, { useState } from "react";
import { Delete, History, RotateCcw } from "lucide-react";

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState("0");
  const [formula, setFormula] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleNum = (num: string) => {
    if (display === "0" || display === "Error") {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOp = (op: string) => {
    setFormula(display + " " + op + " ");
    setDisplay("0");
  };

  const handleClear = () => {
    setDisplay("0");
    setFormula("");
  };

  const handleCalculate = () => {
    try {
      const expr = (formula + display)
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");
      // Safe math evaluation
      const res = Function(`'use strict'; return (${expr})`)();
      const resStr = String(res);
      setHistory((prev) => [`${formula}${display} = ${resStr}`, ...prev]);
      setDisplay(resStr);
      setFormula("");
    } catch {
      setDisplay("Error");
    }
  };

  const btnClass =
    "p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-100 font-bold text-sm transition-all active:scale-95 flex items-center justify-center";
  const opBtnClass =
    "p-3 rounded-2xl bg-violet-600/30 hover:bg-violet-600/50 border border-violet-500/40 text-violet-300 font-bold text-sm transition-all active:scale-95 flex items-center justify-center";

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none p-4 justify-between">
      {/* Display */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-right mb-4 relative flex flex-col justify-end min-h-[100px]">
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="absolute top-3 left-3 text-slate-500 hover:text-slate-300"
          title="Toggle History"
        >
          <History className="w-4 h-4" />
        </button>

        <div className="text-xs text-slate-500 font-mono h-4">{formula}</div>
        <div className="text-3xl font-extrabold text-slate-100 font-mono tracking-wider overflow-x-auto">
          {display}
        </div>
      </div>

      {showHistory ? (
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-3 overflow-y-auto space-y-2 mb-4">
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 mb-2">
            <span>Calculation History</span>
            <button
              onClick={() => setHistory([])}
              className="text-rose-400 hover:underline"
            >
              Clear
            </button>
          </div>
          {history.length === 0 ? (
            <div className="text-xs text-slate-600 text-center py-8">No history yet</div>
          ) : (
            history.map((item, idx) => (
              <div key={idx} className="text-xs font-mono text-slate-300 p-2 bg-slate-950 rounded-xl">
                {item}
              </div>
            ))
          )}
        </div>
      ) : (
        /* Keypad */
        <div className="grid grid-cols-4 gap-2 flex-1">
          <button onClick={handleClear} className="p-3 rounded-2xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-900/40 text-rose-400 font-bold text-sm">
            AC
          </button>
          <button onClick={() => setDisplay(String(-parseFloat(display)))} className={btnClass}>
            ±
          </button>
          <button onClick={() => handleOp("%")} className={btnClass}>
            %
          </button>
          <button onClick={() => handleOp("÷")} className={opBtnClass}>
            ÷
          </button>

          <button onClick={() => handleNum("7")} className={btnClass}>7</button>
          <button onClick={() => handleNum("8")} className={btnClass}>8</button>
          <button onClick={() => handleNum("9")} className={btnClass}>9</button>
          <button onClick={() => handleOp("×")} className={opBtnClass}>×</button>

          <button onClick={() => handleNum("4")} className={btnClass}>4</button>
          <button onClick={() => handleNum("5")} className={btnClass}>5</button>
          <button onClick={() => handleNum("6")} className={btnClass}>6</button>
          <button onClick={() => handleOp("−")} className={opBtnClass}>−</button>

          <button onClick={() => handleNum("1")} className={btnClass}>1</button>
          <button onClick={() => handleNum("2")} className={btnClass}>2</button>
          <button onClick={() => handleNum("3")} className={btnClass}>3</button>
          <button onClick={() => handleOp("+")} className={opBtnClass}>+</button>

          <button onClick={() => handleNum("0")} className="col-span-2 p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-100 font-bold text-sm">
            0
          </button>
          <button onClick={() => handleNum(".")} className={btnClass}>.</button>
          <button onClick={handleCalculate} className="p-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm shadow-lg shadow-violet-600/30">
            =
          </button>
        </div>
      )}
    </div>
  );
};
