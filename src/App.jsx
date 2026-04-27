import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { slides } from './slides'
import './index.css'

function CoverSlide({ slide }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-5 bg-blue-500 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 bg-purple-500 translate-x-1/3 translate-y-1/3" />
      <div className="relative z-10 max-w-4xl">
        <div className="mb-6">
          <span className="inline-block px-4 py-1.5 bg-blue-900/40 border border-blue-700/50 rounded-full text-blue-300 text-sm font-medium tracking-widest uppercase">
            {slide.event}
          </span>
        </div>
        <h1 className="text-4xl font-bold text-white leading-tight mb-4">{slide.title}</h1>
        <h2 className="text-2xl text-blue-400 font-semibold mb-8">{slide.subtitle}</h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8" />
        <p className="text-xl text-slate-300 font-medium mb-2">{slide.speaker}</p>
        <p className="text-slate-400 text-base mb-2">{slide.location}</p>
        <p className="text-slate-500 text-sm">{slide.institution}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {slide.tags?.map((t) => (
            <span key={t} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-slate-400 text-xs">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function SlideHeader({ slide }) {
  const moduleColors = {
    'Módulo 1': 'text-blue-400 border-blue-700/40 bg-blue-900/20',
    'Módulo 2': 'text-cyan-400 border-cyan-700/40 bg-cyan-900/20',
    'Módulo 3': 'text-purple-400 border-purple-700/40 bg-purple-900/20',
    'Módulo 4': 'text-emerald-400 border-emerald-700/40 bg-emerald-900/20',
    'Módulo 5': 'text-amber-400 border-amber-700/40 bg-amber-900/20',
  }
  const cls = moduleColors[slide.module] || 'text-slate-400 border-slate-700 bg-slate-800/40'
  return (
    <div>
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider mb-3 ${cls}`}>
        {slide.module} · {slide.moduleTitle}
      </div>
      <h2 className="text-2xl font-bold text-white leading-tight">{slide.title}</h2>
      {slide.subtitle && <p className="text-slate-400 text-base mt-1">{slide.subtitle}</p>}
      <div className="h-px bg-gradient-to-r from-blue-700/50 via-purple-700/30 to-transparent mt-3" />
    </div>
  )
}

function ResultHighlightSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="flex flex-col md:flex-row gap-8 flex-1 items-start mt-6">
        <div className="flex-shrink-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-700/40 rounded-2xl p-8 min-w-[220px]">
          <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{slide.metricValue}</div>
          <div className="text-blue-300 font-semibold text-center mt-2 text-sm">{slide.metricLabel}</div>
          <div className="text-slate-500 text-xs text-center mt-2">{slide.metricSubtext}</div>
        </div>
        <div className="flex-1 space-y-4">
          {slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}
        </div>
      </div>
    </div>
  )
}

function TableSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 space-y-4">
        {slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}
        {slide.tableData && (
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  {slide.tableData.headers.map((h) => (<th key={h} className="px-4 py-3 text-left text-blue-400 font-semibold">{h}</th>))}
                </tr>
              </thead>
              <tbody>
                {slide.tableData.rows.map((row, i) => (
                  <tr key={i} className={`border-b border-slate-800 ${i % 2 === 0 ? 'bg-slate-800/30' : ''}`}>
                    {row.map((cell, j) => (<td key={j} className="px-4 py-3 text-slate-300">{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function ArchitectureSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 space-y-3">{slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}</div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {slide.stages?.map((s) => (
          <div key={s.stage} className={`rounded-xl border p-6 ${s.color === 'blue' ? 'bg-blue-900/20 border-blue-700/40' : 'bg-purple-900/20 border-purple-700/40'}`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <span className={`text-xs font-bold uppercase tracking-wider ${s.color === 'blue' ? 'text-blue-400' : 'text-purple-400'}`}>{s.stage}</span>
                <h3 className="text-white font-semibold text-lg">{s.title}</h3>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{s.description}</p>
          </div>
        ))}
      </div>
      {slide.future && (<div className="mt-4 p-4 rounded-lg bg-slate-800/60 border border-slate-700/50"><p className="text-slate-400 text-sm italic">{slide.future}</p></div>)}
    </div>
  )
}

function MathSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 space-y-3">{slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}</div>
      <div className="my-6 p-6 rounded-2xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/40 text-center">
        <div className="text-3xl font-mono font-bold text-white">{slide.mainFormula}</div>
      </div>
      <div className="space-y-2 mb-4">
        {slide.formulaDescription?.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="text-blue-500 mt-1">▸</span>
            <span className="text-slate-300 text-sm font-mono">{item}</span>
          </div>
        ))}
      </div>
      {slide.interpretation && (<div className="mt-4 p-4 rounded-lg bg-slate-800/50 border-l-4 border-purple-500"><p className="text-slate-300 text-sm leading-relaxed italic">{slide.interpretation}</p></div>)}
    </div>
  )
}

function HyperparamsSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-3 space-y-2">{slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-sm leading-relaxed">{p}</p>))}</div>
      <div className="mt-4 space-y-3">
        {slide.params?.map((param) => (
          <div key={param.name} className="flex gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <div className="flex-shrink-0 min-w-[80px]">
              <div className="text-xs text-slate-500 mb-1">Parámetro</div>
              <div className="text-blue-400 font-mono font-bold text-sm">{param.name}</div>
              <div className="text-2xl font-bold text-white mt-1">{param.value}</div>
            </div>
            <div className="flex-1">
              <p className="text-slate-300 text-sm leading-relaxed mb-2">{param.description}</p>
              <span className="inline-block px-2 py-0.5 bg-blue-900/30 border border-blue-700/30 rounded text-blue-400 text-xs">{param.impact}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ConclusionSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 space-y-4">{slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}</div>
      {slide.keyFindings && (
        <div className="mt-6">
          <h3 className="text-blue-400 font-semibold text-sm uppercase tracking-wider mb-3">Hallazgos Clave</h3>
          <div className="grid grid-cols-2 gap-3">
            {slide.keyFindings.map((f, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-blue-900/20 border border-blue-700/30">
                <span className="text-blue-400">✓</span>
                <span className="text-slate-300 text-sm font-mono">{f}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {slide.keyPoints && (
        <div className="mt-6 space-y-2">
          {slide.keyPoints.map((p, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/40 border border-slate-700/40">
              <span className="text-purple-400 mt-0.5">▸</span>
              <span className="text-slate-300 text-sm font-mono">{p}</span>
            </div>
          ))}
        </div>
      )}
      {slide.contributions && (
        <div className="mt-4 space-y-3">
          {slide.contributions.map((c, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <h4 className="text-blue-400 font-semibold text-sm mb-2">{c.title}</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function TransitionSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 space-y-4">{slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}</div>
      {slide.quote && (
        <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-700/30">
          <p className="text-blue-200 text-lg italic font-medium text-center leading-relaxed">{slide.quote}</p>
        </div>
      )}
      {slide.nextModule && (
        <div className="mt-6 flex items-center gap-4 p-4 rounded-xl bg-purple-900/20 border border-purple-700/40">
          <span className="text-purple-400 text-2xl">→</span>
          <div>
            <p className="text-slate-500 text-xs uppercase tracking-wider">Siguiente</p>
            <p className="text-purple-300 font-semibold">{slide.nextModule}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function AcknowledgementsSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-8 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 p-5 rounded-2xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-700/30">
        <p className="text-blue-200 text-lg font-medium text-center leading-relaxed italic">{slide.closingMessage}</p>
      </div>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {slide.institutions?.map((inst) => (
          <div key={inst.name} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
            <div>
              <div className="text-white font-semibold text-sm">{inst.name}</div>
              <div className="text-slate-500 text-xs">{inst.role}</div>
            </div>
          </div>
        ))}
      </div>
      {slide.collaborators && (
        <div className="mt-4">
          <h3 className="text-slate-500 text-xs uppercase tracking-wider mb-2">Colaboradores</h3>
          <div className="flex flex-wrap gap-2">
            {slide.collaborators.map((c) => (<span key={c} className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-xs">{c}</span>))}
          </div>
        </div>
      )}
      <div className="mt-5 flex items-center gap-4">
        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
          <p className="text-slate-400 text-xs">Ponente</p>
          <p className="text-white font-semibold">{slide.speaker}</p>
          <p className="text-blue-400 text-sm">{slide.email}</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
          <p className="text-slate-400 text-xs">Evento</p>
          <p className="text-white font-semibold text-sm">{slide.event}</p>
        </div>
      </div>
    </div>
  )
}

function GenericContentSlide({ slide }) {
  return (
    <div className="flex flex-col h-full px-14 py-10 overflow-y-auto">
      <SlideHeader slide={slide} />
      <div className="mt-4 space-y-4 flex-1">
        {slide.content?.map((p, i) => (<p key={i} className="text-slate-300 text-base leading-relaxed">{p}</p>))}
        {slide.stats && (
          <div className="flex gap-6 mt-4">
            {slide.stats.map((s) => (
              <div key={s.label} className="text-center p-4 rounded-xl bg-blue-900/20 border border-blue-700/30 flex-1">
                <div className="text-3xl font-bold text-blue-400">{s.value}</div>
                <div className="text-slate-400 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        )}
        {slide.questions && (
          <div className="space-y-4 mt-2">
            {slide.questions.map((q) => (
              <div key={q.number} className="flex gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-900/50 border border-blue-700/50 flex items-center justify-center">
                  <span className="text-blue-400 font-bold text-sm">{q.number}</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{q.question}</p>
              </div>
            ))}
          </div>
        )}
        {slide.highlight && (
          <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/40">
            <p className="text-blue-300 font-mono text-sm font-semibold">{slide.highlight}</p>
          </div>
        )}
        {slide.quote && (
          <div className="mt-4 p-5 rounded-2xl bg-slate-800/50 border-l-4 border-blue-500">
            <p className="text-blue-200 text-base italic leading-relaxed">{slide.quote}</p>
          </div>
        )}
        {slide.formula && (
          <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-slate-700 text-center">
            <p className="text-green-400 font-mono text-sm">{slide.formula}</p>
          </div>
        )}
        {slide.example && (
          <div className="mt-4 space-y-3">
            <div className="p-4 rounded-lg bg-slate-900 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider">Ejemplo real anonimizado</p>
              <p className="text-green-400 font-mono text-xs">{slide.example.original}</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-900/20 border border-yellow-700/30">
              <p className="text-yellow-400 text-xs"><span className="font-bold">Desafío: </span>{slide.example.challenge}</p>
            </div>
          </div>
        )}
        {slide.code && (
          <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-slate-700 overflow-x-auto">
            <pre className="text-green-400 font-mono text-xs leading-relaxed">{slide.code}</pre>
          </div>
        )}
        {slide.fields && (
          <div className="mt-3 space-y-2">
            {slide.fields.map((f) => (
              <div key={f.category} className="flex gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="flex-shrink-0 w-40"><span className="text-blue-400 font-semibold text-sm">{f.category}</span></div>
                <div className="flex-1">
                  <p className="text-slate-300 text-sm">{f.description}</p>
                  <p className="text-slate-500 text-xs mt-1 italic">{f.importance}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        {slide.modelComparison && (
          <div className="mt-4 space-y-2">
            {slide.modelComparison.map((m) => (
              <div key={m.model} className={`flex items-center gap-4 p-3 rounded-lg border ${m.selected ? 'bg-blue-900/30 border-blue-600/60' : 'bg-slate-800/40 border-slate-700/40'}`}>
                <div className="w-28 text-white font-mono font-bold text-sm">{m.model}</div>
                <div className="flex-1 flex gap-4">
                  <span className="text-slate-400 text-xs">Params: <span className="text-slate-300">{m.params}</span></span>
                  <span className={`text-xs px-2 rounded-full ${m.local ? 'bg-green-900/40 text-green-400' : 'bg-red-900/30 text-red-400'}`}>{m.local ? 'Local' : 'Cloud only'}</span>
                  <span className="text-slate-400 text-xs">Costo: <span className="text-slate-300">{m.cost}</span></span>
                </div>
                {m.selected && <span className="text-blue-400 text-xs font-bold border border-blue-600/50 rounded px-2 py-0.5">SELECCIONADO</span>}
              </div>
            ))}
          </div>
        )}
        {slide.riskGroups && (
          <div className="mt-4 grid grid-cols-2 gap-6">
            {slide.riskGroups.map((g) => (
              <div key={g.label} className={`p-5 rounded-xl border ${g.color === 'green' ? 'bg-green-900/20 border-green-700/40' : 'bg-red-900/20 border-red-700/40'}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-2xl font-bold ${g.color === 'green' ? 'text-green-400' : 'text-red-400'}`}>{g.percentage}</span>
                  <h3 className="text-white font-bold">{g.label}</h3>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {g.birads.map((b) => (<span key={b} className={`px-2 py-0.5 rounded-full text-xs font-bold border ${g.color === 'green' ? 'bg-green-900/40 text-green-300 border-green-700/50' : 'bg-red-900/40 text-red-300 border-red-700/50'}`}>BI-RADS {b}</span>))}
                </div>
                <p className="text-slate-400 text-xs mb-1">Acción: <span className="text-slate-300">{g.action}</span></p>
                <p className="text-slate-400 text-xs">Malignidad: <span className="text-slate-300">{g.malignancy}</span></p>
              </div>
            ))}
          </div>
        )}
        {slide.comparison && (
          <div className="mt-4 space-y-2">
            {slide.comparison.map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                <span className="text-slate-400 text-sm w-36">{c.label}</span>
                <div className="flex-1 h-6 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                  <div className={`h-full rounded-full ${c.auc >= 0.95 ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-blue-800'}`} style={{width: `${c.auc * 100}%`}} />
                </div>
                <span className="text-white font-mono font-bold text-sm w-14 text-right">{c.auc.toFixed(3)}</span>
              </div>
            ))}
          </div>
        )}
        {slide.datasetStats && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
            {slide.datasetStats.map((s) => (
              <div key={s.label} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/50 text-center">
                <div className="text-xl font-bold text-blue-400">{s.value}</div>
                <div className="text-slate-400 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function renderSlide(slide) {
  switch (slide.type) {
    case 'cover': return <CoverSlide slide={slide} />
    case 'result_highlight': return <ResultHighlightSlide slide={slide} />
    case 'table': return <TableSlide slide={slide} />
    case 'architecture': return <ArchitectureSlide slide={slide} />
    case 'math': return <MathSlide slide={slide} />
    case 'hyperparams': return <HyperparamsSlide slide={slide} />
    case 'conclusion': return <ConclusionSlide slide={slide} />
    case 'transition': return <TransitionSlide slide={slide} />
    case 'acknowledgements': return <AcknowledgementsSlide slide={slide} />
    default: return <GenericContentSlide slide={slide} />
  }
}

const variants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
}

const moduleRanges = [
  { id: 'M1', label: 'Contexto', start: 1, end: 10, color: '#3b82f6' },
  { id: 'M2', label: 'NLP/IA', start: 11, end: 25, color: '#06b6d4' },
  { id: 'M3', label: 'Riesgo', start: 26, end: 40, color: '#a855f7' },
  { id: 'M4', label: 'Multimodal', start: 41, end: 50, color: '#10b981' },
  { id: 'M5', label: 'XAI/Ética', start: 51, end: 60, color: '#f59e0b' },
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const total = slides.length

  const go = useCallback((delta) => {
    setCurrent((prev) => {
      const next = Math.max(0, Math.min(total - 1, prev + delta))
      if (next !== prev) setDirection(delta)
      return next
    })
  }, [total])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const slide = slides[current]
  const currentModule = moduleRanges.find(m => current + 1 >= m.start && current + 1 <= m.end)
  const progressPct = ((current + 1) / total) * 100

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 select-none">
      <div className="flex items-center justify-between px-6 py-2 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-sm flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-slate-600 text-xs font-mono">IEEE CBMS 2026</span>
          <span className="text-slate-700">·</span>
          <span className="text-slate-500 text-xs">Mammotwin — Juan Salvador Toledo Rios</span>
        </div>
        <div className="flex gap-3 items-center">
          {moduleRanges.map((m) => {
            const active = current + 1 >= m.start && current + 1 <= m.end
            return (
              <button key={m.id} onClick={() => { setDirection(m.start - 1 > current ? 1 : -1); setCurrent(m.start - 1) }}
                className={`text-xs px-2 py-0.5 rounded-full transition-all ${active ? 'font-bold' : 'text-slate-600 hover:text-slate-400'}`}
                style={active ? { color: m.color, backgroundColor: m.color + '20', border: `1px solid ${m.color}50` } : {}}>
                {m.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        <div className="absolute left-0 top-0 h-full w-16 z-20 cursor-w-resize flex items-center justify-start pl-2 opacity-0 hover:opacity-100 transition-opacity" onClick={() => go(-1)}>
          <div className="w-8 h-8 rounded-full bg-slate-700/60 border border-slate-600/40 flex items-center justify-center text-slate-300 text-lg">‹</div>
        </div>
        <div className="absolute right-0 top-0 h-full w-16 z-20 cursor-e-resize flex items-center justify-end pr-2 opacity-0 hover:opacity-100 transition-opacity" onClick={() => go(1)}>
          <div className="w-8 h-8 rounded-full bg-slate-700/60 border border-slate-600/40 flex items-center justify-center text-slate-300 text-lg">›</div>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
              transition={{ type: 'spring', stiffness: 380, damping: 35, mass: 0.8 }} className="absolute inset-0 overflow-hidden">
              {renderSlide(slide)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex-shrink-0 border-t border-slate-800/70 bg-slate-950/80 backdrop-blur-sm">
        <div className="h-1 w-full bg-slate-800 relative overflow-hidden">
          <div className="h-full rounded-full transition-all duration-400" style={{ width: `${progressPct}%`, background: 'linear-gradient(90deg, #3b82f6, #a855f7)' }} />
          {moduleRanges.map((m) => (<div key={m.id} className="absolute top-0 h-full w-0.5" style={{ left: `${((m.start - 1) / total) * 100}%`, background: m.color + '60' }} />))}
        </div>
        <div className="flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-3">
            {currentModule && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full border"
                style={{ color: currentModule.color, borderColor: currentModule.color + '50', background: currentModule.color + '15' }}>
                {slide.module}: {slide.moduleTitle}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => go(-1)} disabled={current === 0} className="w-7 h-7 rounded-full border border-slate-700 bg-slate-800 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm flex items-center justify-center">‹</button>
            <span className="text-slate-400 text-sm font-mono tabular-nums">
              <span className="text-white font-bold">{current + 1}</span>
              <span className="text-slate-600"> / </span>
              <span>{total}</span>
            </span>
            <button onClick={() => go(1)} disabled={current === total - 1} className="w-7 h-7 rounded-full border border-slate-700 bg-slate-800 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm flex items-center justify-center">›</button>
          </div>
        </div>
      </div>
    </div>
  )
}
