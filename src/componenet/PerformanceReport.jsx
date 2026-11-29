import React from 'react'

const summaryStats = [
  { label: 'Average Latency', value: '571.74 ms', sub: 'Across 4,647 requests', tone: 'text-indigo-400' },
  { label: 'P95 Latency', value: '756.17 ms', sub: 'Target SLA < 3,000 ms', tone: 'text-emerald-400' },
  { label: 'Throughput', value: '25.55 req/s', sub: 'Up to 50 concurrent VUs', tone: 'text-sky-400' },
  { label: 'HTTP Failure Rate', value: '0%', sub: '0 failed of 4,647 requests', tone: 'text-emerald-400' }
]

const detailedMetrics = [
  { metric: 'Average latency', result: '571.74 ms' },
  { metric: 'Minimum latency', result: '477.9 ms' },
  { metric: 'Median (P50)', result: '520.45 ms' },
  { metric: 'P90 latency', result: '641.18 ms' },
  { metric: 'P95 latency', result: '756.17 ms' },
  { metric: 'Maximum latency', result: '6.51 s (6,510 ms)' },
  { metric: 'Requests completed', result: '4,647' },
  { metric: 'Requests/sec', result: '25.55' },
  { metric: 'HTTP failures', result: '0' },
  { metric: 'Maximum virtual users', result: '50' },
  { metric: 'Total received', result: '8.5 MB' },
  { metric: 'Total sent', result: '316 KB' }
]

const latencyBars = [
  { label: 'P50 (Median)', ms: 520.45, display: '520 ms', widthPct: 8, barClass: 'from-emerald-500 to-teal-400' },
  { label: 'P90', ms: 641.18, display: '641 ms', widthPct: 10, barClass: 'from-indigo-500 to-sky-400' },
  { label: 'P95', ms: 756.17, display: '756 ms', widthPct: 12, barClass: 'from-violet-500 to-indigo-400' },
  { label: 'Maximum Outlier', ms: 6510, display: '6,510 ms (6.51 s)', widthPct: 100, barClass: 'from-amber-500 to-rose-500' }
]

const milestones = [
  { test: 'Public API baseline (/feed, /polls, /qa up to 50 VUs)', status: 'Completed', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  { test: 'Individual endpoint latency (P95 < 3000 ms each)', status: 'Next', badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  { test: '100 concurrent VUs', status: 'Pending', badge: 'bg-slate-800 text-slate-400 border-slate-700' },
  { test: '200 concurrent VUs', status: 'Pending', badge: 'bg-slate-800 text-slate-400 border-slate-700' },
  { test: 'Authentication load', status: 'Pending', badge: 'bg-slate-800 text-slate-400 border-slate-700' },
  { test: 'Confession creation load', status: 'Pending', badge: 'bg-slate-800 text-slate-400 border-slate-700' },
  { test: 'Redis cache performance', status: 'Pending', badge: 'bg-slate-800 text-slate-400 border-slate-700' },
  { test: 'AI moderation latency', status: 'Pending', badge: 'bg-slate-800 text-slate-400 border-slate-700' }
]

function PerformanceReport({ SectionHeading }) {
  return (
    <section id="performance" className="space-y-10">
      <SectionHeading
        label="K6_LOAD_TEST --vus 50"
        title="Backend Performance &amp; Load Test Report"
        description="Public API baseline benchmark across /feed, /polls, and /qa ramping up to 50 concurrent virtual users with zero failed HTTP requests."
      />

      {/* Summary KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryStats.map((item, idx) => (
          <div key={idx} className="card p-5 border-gray-800 bg-gray-950/70 space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              {item.label}
            </span>
            <p className={`text-2xl sm:text-3xl font-extrabold font-mono ${item.tone}`}>
              {item.value}
            </p>
            <p className="text-xs text-slate-400">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Latency Distribution + Bandwidth */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6 border-gray-800 bg-gray-950/70 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-100">Latency Distribution</h3>
            <span className="text-[11px] font-mono text-slate-400">95% ≤ 756.17 ms</span>
          </div>

          <div className="space-y-4">
            {latencyBars.map((bar, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">{bar.label}</span>
                  <span className="font-mono font-semibold text-slate-200">{bar.display}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-gray-900 overflow-hidden border border-gray-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${bar.barClass}`}
                    style={{ width: `${bar.widthPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              Application Bandwidth
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-400">Incoming (Received)</p>
                <p className="font-mono font-semibold text-slate-100 mt-0.5">47 KB/s avg · 8.5 MB total</p>
              </div>
              <div>
                <p className="text-slate-400">Outgoing (Sent)</p>
                <p className="font-mono font-semibold text-slate-100 mt-0.5">1.7 KB/s avg · 316 KB total</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Table */}
        <div className="card p-6 border-gray-800 bg-gray-950/70 space-y-4">
          <h3 className="text-base font-bold text-slate-100">Detailed k6 Metrics</h3>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            {detailedMetrics.map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-gray-800/80 bg-gray-900/40 px-3 py-2"
              >
                <span className="text-slate-400">{row.metric}</span>
                <span className="font-mono font-semibold text-slate-100">{row.result}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Observations & Roadmap */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6 border-gray-800 bg-gray-950/70 space-y-4">
          <h3 className="text-base font-bold text-slate-100">Engineering Observations</h3>
          <div className="space-y-3 text-xs leading-relaxed">
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5 space-y-1.5">
              <p className="font-semibold text-emerald-400">What Looks Good</p>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li>All 4,647 requests completed with 0% HTTP failure rate.</li>
                <li>P95 latency (756.17 ms) is well under the 3,000 ms threshold.</li>
                <li>Sustained 25.55 req/s with zero interrupted k6 iterations.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3.5 space-y-1.5">
              <p className="font-semibold text-amber-400">Needs Investigation</p>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li>Single 6.51 s maximum latency outlier exceeds the 571.74 ms mean.</li>
                <li>Per-endpoint attribution &amp; Render CPU/memory/DB metrics needed before 200 VUs.</li>
                <li>Auth, DB writes, Redis cache misses, and AI moderation still pending load tests.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-800 bg-black/50 p-3 font-mono text-[11px] text-indigo-300 overflow-x-auto">
              k6 run --summary-trend-stats &quot;avg,min,med,max,p(90),p(95),p(99)&quot; test.js
            </div>
          </div>
        </div>

        <div className="card p-6 border-gray-800 bg-gray-950/70 space-y-4">
          <h3 className="text-base font-bold text-slate-100">Performance Milestones</h3>
          <div className="space-y-2">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 rounded-lg border border-gray-800/80 bg-gray-900/40 px-3 py-2 text-xs"
              >
                <span className="text-slate-300">{m.test}</span>
                <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-semibold ${m.badge}`}>
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PerformanceReport
