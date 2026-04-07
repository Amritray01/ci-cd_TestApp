import { useState } from "react";

function App() {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // In a real deployed app, this would be an environment variable
  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/calculate";

  const handleCalculate = async (operation) => {
    setError("");
    setResult(null);

    if (input1 === "" || input2 === "") {
      setError("Please enter both numbers.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          num1: parseFloat(input1),
          num2: parseFloat(input2),
          operation,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Calculation failed");
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-6 text-center tracking-tight">
          Compute<span className="text-blue-600">Node</span>
        </h1>

        <div className="space-y-4">
          <input
            type="number"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            placeholder="First Number"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-medium transition-all"
          />
          <input
            type="number"
            value={input2}
            onChange={(e) => setInput2(e.target.value)}
            placeholder="Second Number"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-medium transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          {["add", "subtract", "multiply", "divide"].map((op) => (
            <button
              key={op}
              onClick={() => handleCalculate(op)}
              disabled={isLoading}
              className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg shadow-sm transition-colors capitalize disabled:opacity-50"
            >
              {op}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-lg border border-red-100 font-medium text-center">
            {error}
          </div>
        )}

        {result !== null && (
          <div className="mt-6 p-6 bg-blue-50 rounded-lg border border-blue-100 text-center">
            <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider mb-1">
              Result
            </p>
            <p className="text-4xl font-black text-slate-800 break-all">
              {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
