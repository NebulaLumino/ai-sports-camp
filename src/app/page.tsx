"use client";
import { useState } from "react";

function Page() {
  const [state, setState] = useState<Record<string, string>>({
          "sport":"Basketball",
          "campType":"Day Camp",
          "duration":"1 week",
          "ageGroup":"5-8 years",
        });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const accent = "fuchsia";

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        "sport": state["sport"],
        "campType": state["campType"],
        "duration": state["duration"],
        "ageGroup": state["ageGroup"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + accent + "-400 to-" + accent + "-600 bg-clip-text text-transparent"}>
          AI Sports Camp Creator
        </h1>
        <p className="text-gray-400 text-sm">Design and plan comprehensive youth and elite sports camps and training programs</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Sport</label>
            <select
              value={state["sport"]}
              onChange={e => setState(s => ({...s, "sport": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-fuchsia-500"
            >
<option>Basketball</option><option>Football</option><option>Soccer</option><option>Baseball</option><option>Tennis</option><option>Swimming</option><option>Volleyball</option><option>Track & Field</option><option>Multi-Sport</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Camp Type</label>
            <select
              value={state["campType"]}
              onChange={e => setState(s => ({...s, "campType": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-fuchsia-500"
            >
<option>Day Camp</option><option>Overnight Camp</option><option>Elite/Advanced</option><option>Beginner Friendly</option><option>Position Specific</option><option>Team Camp</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Camp Duration</label>
            <select
              value={state["duration"]}
              onChange={e => setState(s => ({...s, "duration": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-fuchsia-500"
            >
<option>1 week</option><option>2 weeks</option><option>3 weeks</option><option>4 weeks</option><option>Summer Long (8 weeks)</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Age Group</label>
            <select
              value={state["ageGroup"]}
              onChange={e => setState(s => ({...s, "ageGroup": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-fuchsia-500"
            >
<option>5-8 years</option><option>9-12 years</option><option>13-15 years</option><option>16-18 years</option><option>College/Adult</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={"mt-5 px-8 py-3 rounded-lg font-semibold text-white transition-all " + (loading ? "bg-" + accent + "-700 cursor-not-allowed" : "bg-" + accent + "-600 hover:bg-" + accent + "-500")}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
      </div>
      {output && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Result</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
