/**
 * SellerDashboard.jsx — Milestone 1 Step 5: High-Contrast Recharts Analytics
 * Features:
 * 1. Four KPI cards (Total Inquiries, Acceptance Rate, Products Listed, Negotiated Value — NEVER Revenue)
 * 2. Inquiry Outcomes donut breakdown
 * 3. Top 5 Product Visits / Inquiries bar chart
 * 4. 7-Day Negotiated Value area trend
 * 5. Explicit "Sample data — live data in Milestone 3" notices
 * 6. Interactive toggle to test Empty & Error states
 */
import { useState } from 'react'
import '../styles/SellerDashboard.css'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

// 7-Day Negotiated Value Sample Data (values in INR formatted from paise)
const SEVEN_DAY_TREND = [
  { day: 'Mon', value: 3400, inquiries: 8 },
  { day: 'Tue', value: 5800, inquiries: 12 },
  { day: 'Wed', value: 4200, inquiries: 9 },
  { day: 'Thu', value: 8900, inquiries: 15 },
  { day: 'Fri', value: 7600, inquiries: 14 },
  { day: 'Sat', value: 12400, inquiries: 22 },
  { day: 'Sun', value: 15800, inquiries: 28 },
]

// Inquiry Outcomes Breakdown
const OUTCOMES_DATA = [
  { name: 'Agreed Deals', value: 38, color: '#2fd975' },
  { name: 'Countered', value: 24, color: '#f5b300' },
  { name: 'Rejected', value: 16, color: '#ff5c5c' },
  { name: 'Expired', value: 10, color: '#9aa2b8' },
]

// Top 5 Product Inquiries
const TOP_PRODUCTS_DATA = [
  { name: 'Country Tomatoes', inquiries: 34, agreed: 22 },
  { name: 'Organic Red Onions', inquiries: 28, agreed: 18 },
  { name: 'Salem Haldi Powder', inquiries: 21, agreed: 15 },
  { name: 'Pure Cotton Dhoti', inquiries: 14, agreed: 9 },
  { name: 'Clay Curd Pot', inquiries: 11, agreed: 6 },
]

export default function SellerDashboard() {
  const [viewState, setViewState] = useState('data') // 'data' | 'empty' | 'error'

  return (
    <div className="seller-dashboard-container" aria-label="Seller Performance Analytics Dashboard">
      {/* Banner */}
      <div className="dashboard-header-banner">
        <div className="dashboard-title-group">
          <h1>Vendor Performance &amp; Settlement Console</h1>
          <p>
            Real-time multi-vendor metrics. Strictly vendor-scoped data governed by atomic state logs.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="dashboard-specimen-pill" aria-label="Demo specimen badge">
            Demo Sample Data
          </span>

          <select
            value={viewState}
            onChange={e => setViewState(e.target.value)}
            style={{
              padding: 'var(--space-1-5) var(--space-3)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-surface-elevated)',
              border: '1.5px solid var(--color-border)',
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: '600',
              cursor: 'pointer',
            }}
            aria-label="Toggle Dashboard State"
          >
            <option value="data">State: Active Data</option>
            <option value="empty">State: Empty Store</option>
            <option value="error">State: Error Fallback</option>
          </select>
        </div>
      </div>

      {viewState === 'empty' ? (
        <div className="dashboard-empty-card" role="status">
          <span style={{ fontSize: '2.5rem' }} aria-hidden="true">
            📦
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-xl)', margin: 0 }}>
            No inquiries yet. Share your products to get started.
          </h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', maxWidth: '30rem', margin: 0 }}>
            When buyers within your district start bargaining for your listings, real-time metrics,
            counter rounds, and agreed values will populate here.
          </p>
          <button type="button" className="empty-state-btn" onClick={() => setViewState('data')}>
            Restore Sample Analytics
          </button>
        </div>
      ) : viewState === 'error' ? (
        <div
          className="dashboard-empty-card"
          style={{ borderColor: 'var(--color-error)' }}
          role="alert"
        >
          <span style={{ fontSize: '2.5rem' }} aria-hidden="true">
            ⚠️
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-xl)', color: 'var(--color-error)', margin: 0 }}>
            Unable to synchronize audit telemetry
          </h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', maxWidth: '30rem', margin: 0 }}>
            Could not fetch vendor-isolated aggregates from primary replica set. In Milestone 3,
            automatic retry with exponential backoff will reconnect.
          </p>
          <button type="button" className="empty-state-btn" onClick={() => setViewState('data')}>
            Retry Synchronization
          </button>
        </div>
      ) : (
        <>
          {/* 4 Required KPI Cards */}
          <section className="kpi-cards-grid" aria-label="Key Performance Indicators">
            {/* KPI 1: Total Inquiries */}
            <article className="kpi-card" aria-label="Metric: Total Inquiries">
              <div className="kpi-card-header">
                <h3 className="kpi-card-title">Total Inquiries</h3>
                <span className="kpi-card-icon" aria-hidden="true">
                  💬
                </span>
              </div>
              <p className="kpi-card-value">108</p>
              <div className="kpi-card-footer">
                <span className="kpi-trend-badge kpi-trend-positive">↑ +18.4%</span>
                <span>Past 30 days</span>
              </div>
            </article>

            {/* KPI 2: Acceptance Rate */}
            <article className="kpi-card" aria-label="Metric: Acceptance Rate">
              <div className="kpi-card-header">
                <h3 className="kpi-card-title">Acceptance Rate</h3>
                <span className="kpi-card-icon" aria-hidden="true">
                  🤝
                </span>
              </div>
              <p className="kpi-card-value">64.2%</p>
              <div className="kpi-card-footer">
                <span>38 agreed of 59 closed</span>
                <span>Goal: &gt;50%</span>
              </div>
            </article>

            {/* KPI 3: Products Listed */}
            <article className="kpi-card" aria-label="Metric: Products Listed">
              <div className="kpi-card-header">
                <h3 className="kpi-card-title">Products Listed</h3>
                <span className="kpi-card-icon" aria-hidden="true">
                  📦
                </span>
              </div>
              <p className="kpi-card-value">28</p>
              <div className="kpi-card-footer">
                <span>All with private floor</span>
                <span>100% Active</span>
              </div>
            </article>

            {/* KPI 4: Negotiated Value (STRICTLY NEVER 'Revenue') */}
            <article className="kpi-card" aria-label="Metric: Negotiated Value">
              <div className="kpi-card-header">
                <h3 className="kpi-card-title">Negotiated Value</h3>
                <span className="kpi-card-icon" aria-hidden="true">
                  💰
                </span>
              </div>
              <p className="kpi-card-value">₹58,100</p>
              <div className="kpi-card-footer">
                <span style={{ color: 'var(--color-accent-text)', fontWeight: 'bold' }}>
                  Settled Volume (Non-Revenue)
                </span>
                <span>Past 7 days</span>
              </div>
            </article>
          </section>

          {/* Charts Grid */}
          <section className="charts-grid-layout" aria-label="Marketplace Visualization Charts">
            {/* Chart 1: 7-Day Negotiated Value Trend Area Chart */}
            <article className="chart-card chart-card-full">
              <div className="chart-card-header">
                <div>
                  <h3 className="chart-card-title">7-Day Negotiated Value &amp; Inquiry Volume Trend</h3>
                  <p className="chart-card-subtitle">
                    Aggregated daily settled sum in integer INR. Fulfilment occurs in-person.
                  </p>
                </div>
                <span className="chart-disclaimer-tag">Sample data — live data in Milestone 3</span>
              </div>

              <div className="chart-canvas-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SEVEN_DAY_TREND} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="valueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b3fff" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#3b3fff" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} />
                    <YAxis
                      stroke="var(--color-text-secondary)"
                      fontSize={12}
                      tickLine={false}
                      tickFormatter={val => `₹${val}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-surface-elevated)',
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text-primary)',
                        fontSize: '12px',
                      }}
                      formatter={val => [`₹${val}`, 'Negotiated Value']}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#3b3fff"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#valueGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            {/* Chart 2: Top 5 Product Inquiries */}
            <article className="chart-card">
              <div className="chart-card-header">
                <div>
                  <h3 className="chart-card-title">Top 5 Products by Inquiries</h3>
                  <p className="chart-card-subtitle">Comparison of inquiries vs settled bargains</p>
                </div>
                <span className="chart-disclaimer-tag">Sample data</span>
              </div>

              <div className="chart-canvas-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TOP_PRODUCTS_DATA} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                    <XAxis type="number" stroke="var(--color-text-secondary)" fontSize={11} tickLine={false} />
                    <YAxis dataKey="name" type="category" stroke="var(--color-text-secondary)" fontSize={11} tickLine={false} width={100} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-surface-elevated)',
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text-primary)',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--color-text-secondary)' }} />
                    <Bar dataKey="inquiries" name="Inquiries" fill="#3b3fff" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="agreed" name="Settled" fill="#2fd975" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>

            {/* Chart 3: Inquiry Outcomes Breakdown */}
            <article className="chart-card">
              <div className="chart-card-header">
                <div>
                  <h3 className="chart-card-title">Inquiry Outcome Ratio</h3>
                  <p className="chart-card-subtitle">Terminal bargain status distribution</p>
                </div>
                <span className="chart-disclaimer-tag">Sample data</span>
              </div>

              <div className="chart-canvas-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={OUTCOMES_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {OUTCOMES_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-surface-elevated)',
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text-primary)',
                        fontSize: '12px',
                      }}
                      formatter={val => [`${val}%`, 'Share']}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--color-text-secondary)' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </article>
          </section>
        </>
      )}
    </div>
  )
}
