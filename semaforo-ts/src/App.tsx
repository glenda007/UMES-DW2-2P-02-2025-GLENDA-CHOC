import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [timeValue, setTimeValue] = useState<number>(5);
  const [time, setTime] = useState<number>(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          return timeValue;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeValue]);

  const resetTime = (seconds: number): void => {
    setTimeValue(seconds);
    setTime(seconds);
  };

  return (
    <div className="bg-gray-900 min-h-screen flex flex-colum">
      <h1 className="text-white text-2xl font-bold">Semáforo</h1>
      <div className="bgColor:gray-800">
      </div>
      <p className="text-white text-xl">Tiempo restante: {time}s</p>
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => resetTime(5)}
      >
        5 segundos
      </button>
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => resetTime(10)}
      >
        10 segundos
      </button>
    </div>
  );
}

export default App;