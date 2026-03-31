'use client';

import { useState } from 'react';

const ACCENT = 'hsl(150, 70%, 45%)';
const SYSTEM_PROMPT = `You are an expert in theory of change development, program theory, and logic modeling with 15+ years of experience in nonprofit strategy. Generate a comprehensive Theory of Change and Logic Model based on the user's program information.

Include ALL of the following in clean markdown:

# THEORY OF CHANGE & LOGIC MODEL

## Executive Summary
Brief overview of the theory of change and how it drives the program.

## Problem Statement
Clear, data-informed statement of the problem being addressed.

## Long-Term Goal / Vision
The ultimate systemic change the organization is working toward (5-10 year horizon).

## If-Then Pathways
Narrative explanation of the theory of change logic:
- IF we do [activities]...
- THEN we will produce [outputs]...
- THEN we expect [short-term outcomes]...
- WHICH WILL ULTIMATELY LEAD TO [long-term outcomes]...

## Logic Model (Full Table)
A complete logic model table:
| Inputs | Activities | Outputs | Short-Term Outcomes (1-2yr) | Medium-Term Outcomes (3-5yr) | Long-Term Outcomes (5-10yr) |

## Assumptions
Explicit statement of the assumptions underlying your theory of change.

## External Factors / Risks
Contextual factors that could affect success, including systemic barriers.

## Indicators Summary
Key indicators at each outcome level.

## Alignment with Funder Priorities
How this ToC aligns with common nonprofit funder expectations (for foundations, government, etc.).

Be rigorous, specific, and evidence-based. Use realistic examples when not given specific data.`;

export default function TheoryOfChangePage() {
  const [orgName, setOrgName] = useState('');
  const [longGoal, setLongGoal] = useState('');
  const [activities, setActivities] = useState('');
  const [targetPop, setTargetPop] = useState('');
  const [cause, setCause] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Organization: ${orgName}\nLong-Term Goal: ${longGoal}\nCause Area: ${cause}\nTarget Population: ${targetPop}\nProgram Activities: ${activities}\n\nGenerate a Theory of Change and Logic Model.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>🔗</div>
          <div>
            <h1 className="font-bold text-lg">Theory of Change Generator</h1>
            <p className="text-xs text-gray-400">Logic Model Builder & Impact Pathway Designer</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Build Your Theory of Change</h2>
          <p className="text-gray-400">Describe your program's long-term goals and activities — get a complete Theory of Change narrative with if-then pathways and logic model framework.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Organization Name</label>
              <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. Urban Farming Collective"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Cause Area</label>
              <input type="text" value={cause} onChange={(e) => setCause(e.target.value)} placeholder="e.g. Food Security, Climate Justice..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Long-Term Goal — What ultimate change do you want to create?</label>
            <textarea value={longGoal} onChange={(e) => setLongGoal(e.target.value)} placeholder="e.g. A city where every resident has access to fresh, affordable produce within a 15-minute walk from home, regardless of income."
              rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Target Population</label>
              <input type="text" value={targetPop} onChange={(e) => setTargetPop(e.target.value)} placeholder="e.g. Food-insecure families in South Chicago..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Program Activities — What will your organization do?</label>
            <textarea value={activities} onChange={(e) => setActivities(e.target.value)} placeholder="Describe your programs and activities in detail: e.g. Operate 20 urban farms, run nutrition education classes, provide job training in sustainable agriculture, etc."
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating Theory of Change...' : 'Generate Theory of Change'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated Theory of Change</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
