import React from 'react';
import { Pill, Activity, Stethoscope, Store, Settings, PieChart } from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard & KPIs', icon: PieChart },
        { id: 'dispensing', label: 'NHS Dispensing', icon: Pill },
        { id: 'clinical', label: 'Clinical Services', icon: Stethoscope },
        { id: 'private', label: 'Private & OTC', icon: Store },
        { id: 'costs', label: 'Operating Costs', icon: Activity },
        { id: 'assumptions', label: 'Assumptions & Tax', icon: Settings },
    ];

    return (
        <aside className="sidebar">
            <div className="mb-8">
                <h1 className="text-gradient" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Activity size={28} color="#3b82f6" />
                    ForecastPro
                </h1>
                <p style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Pharmacy Viability Engine</p>
            </div>

            <nav className="flex-col gap-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            style={{ background: 'transparent', border: 'none', textAlign: 'left', width: '100%', borderLeft: activeTab === item.id ? '3px solid var(--accent-primary)' : '3px solid transparent' }}
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <p>Changes autosave locally</p>
                <p style={{ marginTop: '0.5rem' }}>v2.0 Calculate Engine</p>
            </div>
        </aside>
    );
};

export default Sidebar;
