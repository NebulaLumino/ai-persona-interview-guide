'use client'
import { useState } from 'react'
export default function Home() {
  const [persona, setPersona] = useState('')
  const [industry, setIndustry] = useState('')
  const [companySize, setCompanySize] = useState('')
  const [product, setProduct] = useState('')
  const [goals, setGoals] = useState('')
  const [format, setFormat] = useState('60-min interview')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!persona.trim()) { setError('Enter persona role'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ persona, industry, companySize, product, goals, format }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI Persona Interview Guide</h1><p className="text-xs text-slate-400">Structured customer persona interview questions</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Persona Role / Title</label><input value={persona} onChange={e=>setPersona(e.target.value)} placeholder="e.g., VP of Marketing" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Industry</label><input value={industry} onChange={e=>setIndustry(e.target.value)} placeholder="e.g., SaaS, E-commerce" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Company Size</label><input value={companySize} onChange={e=>setCompanySize(e.target.value)} placeholder="e.g., 50-200 employees" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Interview Format</label><select value={format} onChange={e=>setFormat(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"><option>30-min interview</option><option>60-min interview</option><option>Quantitative survey</option></select></div>
          </div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Product/Service Being Validated</label><input value={product} onChange={e=>setProduct(e.target.value)} placeholder="e.g., Project management tool for remote teams" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Research Goals</label><input value={goals} onChange={e=>setGoals(e.target.value)} placeholder="e.g., Understand pain points, buying process, decision makers" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate Interview Guide'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Your Interview Guide</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI Persona Interview Guide • Powered by DeepSeek</div></footer>
    </div>
  )
}
