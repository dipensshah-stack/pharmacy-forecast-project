import React from 'react';
import { useAppContext } from '../../context/AppContext';
import SectionCard from '../ui/SectionCard';
import { PieChart as LucidePieChart, TrendingUp, AlertTriangle, RotateCcw } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';

const DashboardView: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
    const { state, outputs, updateSection, resetState } = useAppContext();

    // Helper for formatting currency
    const formatCurrency = (val: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(val);
    const formatPercent = (val: number) => `${val.toFixed(1)}%`;

    return (
        <div className="animate-fade-in" id="dashboard-content">
            <div className="mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>{state.profile.pharmacyName} Forecast</h2>
                    <p>Financial Year: {state.profile.financialYear} ({state.profile.monthsModelled} Months Modelled)</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => {
                            if (window.confirm('Are you sure you want to reset all assumptions and values to their defaults? This cannot be undone.')) {
                                resetState();
                            }
                        }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: '1px solid var(--accent-danger)', color: 'var(--accent-danger)', padding: '0.625rem 1rem', borderRadius: 'var(--radius-md)', fontWeight: 600, cursor: 'pointer' }}
                    >
                        <RotateCcw size={18} />
                        Reset Defaults
                    </button>
                    <button className="primary-button" onClick={() => window.print()} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent-primary)', color: 'white', border: 'none', padding: '0.625rem 1rem', borderRadius: 'var(--radius-md)', fontWeight: 600, cursor: 'pointer' }}>
                        Download Forecast Report
                    </button>
                </div>
            </div>

            {/* High-Level KPIs */}
            <div className="dashboard-grid stagger-1">
                <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(30,41,59,0.9) 100%)', borderTop: '4px solid var(--accent-primary)' }}>
                    <span className="form-label" style={{ color: 'var(--text-secondary)' }}>Total Expected Revenue (Annualised)</span>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '0.5rem 0', color: 'var(--text-primary)' }}>
                        {formatCurrency(outputs.totalRevenue * (12 / state.profile.monthsModelled))}
                    </div>
                    <span className="kpi-delta positive">Monthly: {formatCurrency(outputs.totalRevenue)}</span>
                </div>

                <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(30,41,59,0.9) 100%)', borderTop: outputs.ebitda > 0 ? '4px solid var(--accent-secondary)' : '4px solid var(--accent-danger)' }}>
                    <span className="form-label" style={{ color: 'var(--text-secondary)' }}>EBITDA (Annualised)</span>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '0.5rem 0', color: outputs.ebitda > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                        {formatCurrency(outputs.ebitda * (12 / state.profile.monthsModelled))}
                    </div>
                    <span className="kpi-delta neutral">Monthly: {formatCurrency(outputs.ebitda)}</span>
                </div>

                <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(30,41,59,0.9) 100%)', borderTop: outputs.trueNetPosition > 0 ? '4px solid var(--accent-secondary)' : '4px solid var(--accent-danger)' }}>
                    <span className="form-label" style={{ color: 'var(--text-secondary)' }}>True Net Position (Annualised)</span>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '0.5rem 0', color: outputs.trueNetPosition > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                        {formatCurrency(outputs.trueNetPosition * (12 / state.profile.monthsModelled))}
                    </div>
                    <span className="kpi-delta neutral">Incl. unpaid labor / hidden costs</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
                {/* P&L Summary Section */}
                <div className="stagger-2">
                    <SectionCard title="P&L Summary (Monthly)" icon={<LucidePieChart size={20} className="text-gradient" />}>

                        {/* P&L Charts */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '0.5rem', height: '180px' }}>
                            <div style={{ position: 'relative' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={[
                                                { name: 'NHS Disp.', value: outputs.totalNhsDispensingNetRevenue, color: '#3b82f6', tab: 'dispensing' },
                                                { name: 'NHS Clin.', value: outputs.totalNhsClinicalRevenueMonthly, color: '#10b981', tab: 'clinical' },
                                                { name: 'Priv/OTC', value: outputs.totalPrivateOtcNetContribution, color: '#8b5cf6', tab: 'private' }
                                            ].filter(d => d.value > 0)}
                                            dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={70} stroke="none"
                                            onClick={(data) => setActiveTab(data.payload.tab)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            {[
                                                { name: 'NHS Disp.', value: outputs.totalNhsDispensingNetRevenue, color: '#3b82f6', tab: 'dispensing' },
                                                { name: 'NHS Clin.', value: outputs.totalNhsClinicalRevenueMonthly, color: '#10b981', tab: 'clinical' },
                                                { name: 'Priv/OTC', value: outputs.totalPrivateOtcNetContribution, color: '#8b5cf6', tab: 'private' }
                                            ].filter(d => d.value > 0).map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(value) => formatCurrency(value as number)} contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }} itemStyle={{ color: 'var(--text-primary)' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Revenue Split</div>
                            </div>

                            <div style={{ position: 'relative' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={[
                                                { name: 'Staff', value: outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct, color: '#f43f5e', tab: 'costs' },
                                                { name: 'Property', value: outputs.breakdownCosts.rentRates, color: '#f59e0b', tab: 'costs' },
                                                { name: 'Other', value: outputs.breakdownCosts.other + outputs.breakdownCosts.itWasteReg + outputs.breakdownCosts.utilitiesIns, color: '#64748b', tab: 'costs' }
                                            ].filter(d => d.value > 0)}
                                            dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={70} stroke="none"
                                            onClick={(data) => setActiveTab(data.payload.tab)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            {[
                                                { name: 'Staff', value: outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct, color: '#f43f5e', tab: 'costs' },
                                                { name: 'Property', value: outputs.breakdownCosts.rentRates, color: '#f59e0b', tab: 'costs' },
                                                { name: 'Other', value: outputs.breakdownCosts.other + outputs.breakdownCosts.itWasteReg + outputs.breakdownCosts.utilitiesIns, color: '#64748b', tab: 'costs' }
                                            ].filter(d => d.value > 0).map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(value) => formatCurrency(value as number)} contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }} itemStyle={{ color: 'var(--text-primary)' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Cost Split</div>
                            </div>
                        </div>

                        <div style={{ borderCollapse: 'collapse', width: '100%' }}>

                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span>NHS Dispensing Net Revenue</span>
                                <span style={{ fontWeight: 500 }}>{formatCurrency(outputs.totalNhsDispensingNetRevenue)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span>NHS Clinical Services Revenue</span>
                                <span style={{ fontWeight: 500 }}>{formatCurrency(outputs.totalNhsClinicalRevenueMonthly)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span>Private Services & OTC Net</span>
                                <span style={{ fontWeight: 500 }}>{formatCurrency(outputs.totalPrivateOtcNetContribution)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '2px solid var(--border-subtle)', background: 'rgba(59, 130, 246, 0.05)', borderRadius: 'var(--radius-sm)' }}>
                                <span style={{ fontWeight: 600, paddingLeft: '0.5rem' }}>TOTAL REVENUE</span>
                                <span style={{ fontWeight: 700, paddingRight: '0.5rem', color: 'var(--accent-primary)' }}>{formatCurrency(outputs.totalRevenue)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)', marginTop: '1rem' }}>
                                <span>Staff Costs</span>
                                <span style={{ fontWeight: 500 }}>{formatCurrency(outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span>Property Costs (Rent/Rates)</span>
                                <span style={{ fontWeight: 500 }}>{formatCurrency(outputs.breakdownCosts.rentRates)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span>Other Costs</span>
                                <span style={{ fontWeight: 500 }}>{formatCurrency(outputs.breakdownCosts.other + outputs.breakdownCosts.itWasteReg + outputs.breakdownCosts.utilitiesIns)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', background: 'rgba(239, 68, 68, 0.05)', borderRadius: 'var(--radius-sm)', borderBottom: '2px solid var(--border-subtle)' }}>
                                <span style={{ fontWeight: 600, paddingLeft: '0.5rem' }}>TOTAL OPERATING COSTS</span>
                                <span style={{ fontWeight: 700, paddingRight: '0.5rem', color: 'var(--accent-danger)' }}>{formatCurrency(outputs.totalOperatingCosts)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', marginTop: '1rem' }}>
                                <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>EBITDA</span>
                                <span style={{ fontWeight: 700, fontSize: '1.125rem', color: outputs.ebitda > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                    {formatCurrency(outputs.ebitda)}
                                </span>
                            </div>

                        </div>
                    </SectionCard>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem', marginTop: '2rem' }}>
                        <SectionCard title="Key Operational Metrics">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Gross Profit Margin</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: outputs.grossProfitMargin >= 32 ? 'var(--accent-secondary)' : (outputs.grossProfitMargin > 28 ? '#f59e0b' : 'var(--accent-danger)') }}>
                                            {formatPercent(outputs.grossProfitMargin)} (Target 32%+)
                                        </span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'var(--border-subtle)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${Math.min(100, Math.max(0, outputs.grossProfitMargin))}%`, background: outputs.grossProfitMargin >= 32 ? 'var(--accent-secondary)' : (outputs.grossProfitMargin > 28 ? '#f59e0b' : 'var(--accent-danger)'), transition: 'width 0.5s ease' }} />
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Staff Costs % of Revenue</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: (outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct) / outputs.totalRevenue <= 0.15 ? 'var(--accent-secondary)' : ((outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct) / outputs.totalRevenue < 0.20 ? '#f59e0b' : 'var(--accent-danger)') }}>
                                            {formatPercent(((outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct) / outputs.totalRevenue) * 100)} (Target {'<'}15%)
                                        </span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'var(--border-subtle)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${Math.min(100, Math.max(0, ((outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct) / outputs.totalRevenue) * 100))}%`, background: (outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct) / outputs.totalRevenue <= 0.15 ? 'var(--accent-secondary)' : ((outputs.breakdownCosts.staff + outputs.breakdownCosts.techAct) / outputs.totalRevenue < 0.20 ? '#f59e0b' : 'var(--accent-danger)'), transition: 'width 0.5s ease' }} />
                                    </div>
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard title="Clinical Breakdown">
                            <div style={{ height: '150px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        layout="vertical"
                                        data={[
                                            { name: 'Pharm First', value: outputs.clinicalBreakdown.pharmacyFirst },
                                            { name: 'NMS', value: outputs.clinicalBreakdown.nms },
                                            { name: 'Vaccines', value: outputs.clinicalBreakdown.vaccines },
                                            { name: 'Other', value: outputs.clinicalBreakdown.hypertensionBp + outputs.clinicalBreakdown.contraception + outputs.clinicalBreakdown.other }
                                        ].filter(d => d.value > 0)}
                                        margin={{ top: 5, right: 20, left: 30, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={false} />
                                        <XAxis type="number" stroke="var(--text-secondary)" tick={{ fontSize: 10 }} tickFormatter={(val) => `£${val / 1000}k`} axisLine={false} tickLine={false} />
                                        <YAxis dataKey="name" type="category" stroke="var(--text-secondary)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                                        <Tooltip formatter={(value) => formatCurrency(value as number)} contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }} itemStyle={{ color: 'var(--accent-secondary)' }} cursor={{ fill: 'var(--border-subtle)' }} />
                                        <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} barSize={15} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </SectionCard>
                    </div>

                    <div style={{ marginTop: '2rem' }}>
                        <SectionCard title="Year 2 Projection & Sensitivity Scenarios" icon={<TrendingUp size={20} className="text-gradient" />}>

                            {/* Interactive "What If" Sliders */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '2rem', marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Item & Service Growth (%)</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{formatPercent(state.assumptions.scriptGrowth * 100)}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="-10" max="20" step="1"
                                        value={state.assumptions.scriptGrowth * 100}
                                        onChange={(e) => updateSection('assumptions', { scriptGrowth: parseFloat(e.target.value) / 100 })}
                                        style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
                                    />
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Drag to instantly see the impact on Year 2 Projections</p>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Staff Pay/Cost Uplift (%)</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f43f5e' }}>{formatPercent(state.assumptions.workforceInflation * 100)}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0" max="15" step="1"
                                        value={state.assumptions.workforceInflation * 100}
                                        onChange={(e) => updateSection('assumptions', { workforceInflation: parseFloat(e.target.value) / 100 })}
                                        style={{ width: '100%', accentColor: '#f43f5e' }}
                                    />
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Simulate NMW/NLW impact on Y2 bottom line</p>
                                </div>
                            </div>

                            <div style={{ height: '220px', marginBottom: '1.5rem', marginLeft: '-1.5rem' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={[
                                        {
                                            name: 'Revenue',
                                            'Year 1': outputs.totalRevenue * (12 / state.profile.monthsModelled),
                                            'Year 2': outputs.y2TotalRev
                                        },
                                        {
                                            name: 'EBITDA',
                                            'Year 1': outputs.ebitda * (12 / state.profile.monthsModelled),
                                            'Year 2': outputs.y2Ebitda
                                        },
                                        {
                                            name: 'Net Profit',
                                            'Year 1': outputs.trueNetPosition * (12 / state.profile.monthsModelled),
                                            'Year 2': outputs.y2Net
                                        }
                                    ]} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                                        <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
                                        <YAxis
                                            stroke="var(--text-secondary)"
                                            tick={{ fontSize: 12, fill: 'var(--text-secondary)' }}
                                            axisLine={false}
                                            tickLine={false}
                                            tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`}
                                        />
                                        <Tooltip
                                            formatter={(value) => formatCurrency(value as number)}
                                            contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}
                                            itemStyle={{ color: 'var(--text-primary)' }}
                                            cursor={{ fill: 'var(--border-subtle)' }}
                                        />
                                        <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                                        <Bar dataKey="Year 1" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                                        <Bar dataKey="Year 2" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Projected Y2 Revenue</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{formatCurrency(outputs.y2TotalRev)}</p>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Projected Y2 EBITDA</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 600, color: outputs.y2Ebitda > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                        {formatCurrency(outputs.y2Ebitda)}
                                    </p>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Projected Y2 Net</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 600, color: outputs.y2Net > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                        {formatCurrency(outputs.y2Net)}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
                                Applies setup inflation assumptions (CPCF {state.assumptions.cpcfUplift * 100}%, Workforce {state.assumptions.workforceInflation * 100}%)
                            </p>
                        </SectionCard>
                    </div>
                </div>

                {/* Viability Checklist Section */}
                <div className="stagger-3">
                    <SectionCard title="Viability Checklist" icon={<AlertTriangle size={20} className="text-gradient" />}>
                        <div className="flex-col gap-4">
                            <ChecklistItem
                                label="Operating profit positive?"
                                status={outputs.ebitda > 0}
                                negativeLabel="⛔ NO" positiveLabel="✅ YES"
                                detail="EBITDA positive before drawings"
                            />
                            <ChecklistItem
                                label="Net profit positive after drawings?"
                                status={outputs.netProfitAfterDrawings > 0}
                                negativeLabel="⚠️ NO" positiveLabel="✅ YES"
                                detail="After owner remuneration"
                            />
                            <ChecklistItem
                                label="True position positive?"
                                status={outputs.trueNetPosition > 0}
                                negativeLabel="⛔ NO" positiveLabel="✅ YES"
                                detail="Includes unpaid labor / hidden costs"
                            />
                            <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '0.5rem 0' }} />
                            <ChecklistItem
                                label="PF bundling conditions met?"
                                status={outputs.pfBundlingMet}
                                negativeLabel="⛔ NO" positiveLabel="✅ YES"
                                detail="PCS + HCFS + ABPM + Contraception"
                            />
                            <ChecklistItem
                                label="Operating cost ratio <85%?"
                                status={outputs.operatingCostRatio < 85}
                                negativeLabel="⚠️ HIGH" positiveLabel="✅ YES"
                                detail="Costs ÷ Revenue should be <85%"
                            />
                            <ChecklistItem
                                label="Clinical services >20% revenue?"
                                status={outputs.clinicalServicesRatio > 20}
                                negativeLabel="⚠️ NO" positiveLabel="✅ YES"
                                detail="Target: clinical >20% of total revenue"
                            />
                            <ChecklistItem
                                label="Private revenue >10% revenue?"
                                status={outputs.privateRevenueRatio > 10}
                                negativeLabel="⚠️ NO" positiveLabel="✅ YES"
                                detail="Growing private % is key survival strategy"
                            />
                            <ChecklistItem
                                label="Unpaid PF consults <10% cap?"
                                status={outputs.unpaidConsultsCount < (outputs.pfCap * 0.1)}
                                negativeLabel="⛔ NO" positiveLabel="✅ YES"
                                detail="Minimise free labor above PF cap"
                            />
                            <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '0.5rem 0' }} />
                            <ChecklistItem
                                label="Year 2 projection positive?"
                                status={outputs.y2Net > 0}
                                negativeLabel="⛔ NO" positiveLabel="✅ YES"
                                detail="Forward-look with macro assumptions"
                            />
                        </div>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
};

const ChecklistItem = ({ label, status, detail, negativeLabel, positiveLabel }: { label: string, status: boolean, detail: string, negativeLabel: string, positiveLabel: string }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>{label}</span>
                <span style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    padding: '0.125rem 0.5rem',
                    borderRadius: '4px',
                    background: status ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: status ? 'var(--accent-secondary)' : 'var(--accent-danger)'
                }}>
                    {status ? positiveLabel : negativeLabel}
                </span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{detail}</span>
        </div>
    )
}

export default DashboardView;
