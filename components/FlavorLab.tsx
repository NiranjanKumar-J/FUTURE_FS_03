"use client"; 

import { useState, useEffect } from "react";
import { db } from "../app/firebase"; // Import Firebase DB
import { collection, addDoc, serverTimestamp } from "firebase/firestore"; // Import Firestore functions

// ... (Existing AI Descriptions & Names arrays - No changes)
const aiDescriptions = [
  "Bold choice! Our sensors detect a high probability of deliciousness.",
  "Warning: This flavor might cause extreme happiness.",
  "Interesting... A fusion that defies the laws of physics.",
  "Approved by 9 out of 10 AI bots. The 10th one short-circuited.",
  "Analyzing... Result: Absolute culinary genius.",
  "Wait, is this even legal? Let's make it anyway!"
];

const generatedNames = ["Edition X", "Proto-Type", "The Glitch", "Neon Bite", "Future Fuel"];

export default function FlavorLab() {
  const [flavor, setFlavor] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Initializing...");
  const [result, setResult] = useState<any>(null);

  // ... (Existing useEffect for text animation - No changes)
  useEffect(() => {
    if (loading) {
      const texts = ["Analyzing Molecules...", "Mixing Virtual Ingredients...", "Calculating Crunch Factor...", "Saving to Database..."];
      let i = 0;
      const interval = setInterval(() => {
        setLoadingText(texts[i % texts.length]);
        i++;
      }, 500);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleGenerate = async () => {
    if (!flavor) return;
    
    setLoading(true);
    setResult(null);

    // 1. Generate Fake AI Result
    const aiResult = {
      name: `${flavor} ${generatedNames[Math.floor(Math.random() * generatedNames.length)]}`,
      desc: aiDescriptions[Math.floor(Math.random() * aiDescriptions.length)],
      score: Math.floor(Math.random() * (99 - 70) + 70),
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      originalFlavor: flavor,
      createdAt: new Date().toISOString() // Just for UI if needed
    };

    try {
      // 2. 🔥 SAVE TO FIREBASE BACKEND 🔥
      // This fulfills the "Backend / Data Storage" requirement
      await addDoc(collection(db, "flavor-experiments"), {
        flavorInput: flavor,
        generatedName: aiResult.name,
        aiScore: aiResult.score,
        timestamp: serverTimestamp() // Database server time
      });
      console.log("Saved to Firebase!");
    } catch (e) {
      console.error("Error adding document: ", e);
    }

    // 3. Show Result (Simulate delay)
    setTimeout(() => {
      setLoading(false);
      setResult(aiResult);
    }, 2000);
  };

  return (
    <section className="py-24 px-6 bg-slate-900 text-white relative overflow-hidden">
      {/* ... (SAME JSX AS BEFORE - NO VISUAL CHANGES) ... */}
      
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-snickersBlue opacity-20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-snickersRed opacity-20 blur-[100px] rounded-full"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-black mb-4">
          AI FLAVOR <span className="text-transparent bg-clip-text bg-gradient-to-r from-snickersRed to-orange-500">LAB</span> 🧪
        </h2>
        <p className="text-blue-200 text-lg mb-10">
          Input any ingredient. Our neural engine will prototype it instantly.
        </p>

        {/* Input Area */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center max-w-lg mx-auto mb-12">
          <input 
            type="text" 
            placeholder="e.g. Chilli, Bacon, Matcha..." 
            className="bg-white/10 text-white placeholder-slate-400 px-6 py-4 w-full rounded-xl outline-none border border-white/10 focus:border-snickersRed transition-colors"
            value={flavor}
            onChange={(e) => setFlavor(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full md:w-auto bg-snickersRed hover:bg-red-700 disabled:bg-slate-700 px-8 py-4 rounded-xl font-bold shadow-lg transition-all min-w-[150px]"
          >
            {loading ? "Thinking..." : "Invent"}
          </button>
        </div>

        {/* LOADING ANIMATION */}
        {loading && (
          <div className="text-snickersRed font-mono text-lg animate-pulse">
            &gt; {loadingText}
          </div>
        )}

        {/* RESULT CARD */}
        {result && !loading && (
          <div className="mt-8 mx-auto max-w-md bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl transform hover:scale-105 transition-all duration-500 shadow-2xl flex flex-col items-center">
            
            {/* AI ENERGY CORE ANIMATION */}
            <div className="relative w-32 h-32 flex items-center justify-center mb-6">
              <div 
                className="absolute w-full h-full rounded-full border-2 border-dashed animate-[spin_10s_linear_infinite]"
                style={{ borderColor: result.color, opacity: 0.3 }}
              ></div>
              <div 
                className="absolute w-24 h-24 rounded-full border-t-4 border-b-4 animate-[spin_3s_linear_infinite]"
                style={{ borderColor: result.color, boxShadow: `0 0 20px ${result.color}` }}
              ></div>
              <div 
                className="w-16 h-16 rounded-full animate-pulse flex items-center justify-center bg-white/10 backdrop-blur-md"
                style={{ backgroundColor: result.color, boxShadow: `0 0 50px ${result.color}` }}
              >
                <span className="text-3xl font-black text-white drop-shadow-md">
                  {result.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{result.name}</h3>
            <p className="text-slate-300 italic mb-6">"{result.desc}"</p>

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="bg-slate-800/50 p-4 rounded-xl text-center">
                <span className="block text-xs text-slate-400 uppercase">AI Score</span>
                <span className="text-2xl font-bold text-green-400">{result.score}%</span>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl text-center">
                <span className="block text-xs text-slate-400 uppercase">Status</span>
                <span className="text-2xl font-bold text-blue-400">Approved</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}