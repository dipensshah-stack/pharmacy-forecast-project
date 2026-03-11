import React from 'react';
import { useAppContext } from '../../context/AppContext';
import SectionCard from '../ui/SectionCard';
import InputRow from '../ui/InputRow';
import { Activity } from 'lucide-react';

const CostsView: React.FC = () => {
    const { state, updateSection, outputs } = useAppContext();

    const handleUpdate = (field: keyof typeof state.costs, value: string, isFloat = false) => {
        const num = isFloat ? parseFloat(value) : parseInt(value, 10);
        updateSection('costs', { [field]: isNaN(num) ? 0 : num });
    };

    return (
        <div className="animate-fade-in">
            <h2 className="mb-8 text-gradient" style={{ fontSize: '2rem' }}>Operating Costs</h2>

            <div className="dashboard-grid">
                <div className="kpi-card">
                    <span className="kpi-label">Total Operating Costs (Monthly)</span>
                    <span className="kpi-value">£{outputs.totalOperatingCosts.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    <span className="kpi-delta neutral">Excl. Depreciation & Drawings</span>
                </div>
                <div className="kpi-card">
                    <span className="kpi-label">Operating Cost Ratio</span>
                    <span className="kpi-value">{outputs.operatingCostRatio.toFixed(1)}%</span>
                    <span className={`kpi-delta ${outputs.operatingCostRatio < 85 ? 'positive' : 'negative'}`}>
                        Benchmark: &lt;85% of Total Revenue
                    </span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <SectionCard title="Workforce Costs" icon={<Activity size={20} className="text-gradient" />}>
                    <InputRow
                        label="Employed Pharmacist — monthly all-in cost"
                        value={state.costs.employedPharmacistCost}
                        onChange={(v) => handleUpdate('employedPharmacistCost', v)}
                        prefix="£"
                     tooltip="Total monthly cost (salary, NI, pension) for directly employed pharmacists."
                    />
                    <InputRow
                        label="Pharmacist contracted hours per week"
                        value={state.costs.pharmacistHours}
                        onChange={(v) => handleUpdate('pharmacistHours', v)}
                     tooltip="Total combined weekly hours worked by employed pharmacists."
                    />
                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <InputRow
                        label="Locum hours used per week"
                        value={state.costs.locumHoursWk}
                        onChange={(v) => handleUpdate('locumHoursWk', v)}
                     tooltip="Average number of hours covered by locum pharmacists each week."
                    />
                    <InputRow
                        label="Locum hourly rate"
                        value={state.costs.locumRate}
                        onChange={(v) => handleUpdate('locumRate', v, true)}
                        prefix="£" step="0.5"
                     tooltip="Average hourly rate paid to locum pharmacists."
                    />
                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <InputRow
                        label="Pharmacy Technician — monthly all-in cost"
                        value={state.costs.technicianCost}
                        onChange={(v) => handleUpdate('technicianCost', v)}
                        prefix="£"
                     tooltip="Total monthly cost for employed pharmacy technicians."
                    />
                    <InputRow
                        label="Dispensing Assistants / ACTs — monthly cost"
                        value={state.costs.dispensingAssistantCost}
                        onChange={(v) => handleUpdate('dispensingAssistantCost', v)}
                        prefix="£"
                     tooltip="Total monthly cost for dispensing assistants and accuracy checking technicians."
                    />
                </SectionCard>

                <SectionCard title="Overheads & Fixed Costs" icon={<Activity size={20} className="text-gradient" />}>
                    <InputRow label="Rent / Lease (monthly)" value={state.costs.rent} onChange={(v) => handleUpdate('rent', v)} prefix="£"  tooltip="Monthly rent and leasehold charges for the premises."
                    />
                    <InputRow label="Business Rates (monthly)" value={state.costs.businessRates} onChange={(v) => handleUpdate('businessRates', v)} prefix="£"  tooltip="Monthly local authority business rates payable."
                    />
                    <InputRow label="Utilities (monthly)" value={state.costs.utilities} onChange={(v) => handleUpdate('utilities', v)} prefix="£"  tooltip="Monthly costs for gas, electricity, and water."
                    />
                    <InputRow label="Insurance (monthly)" value={state.costs.insurance} onChange={(v) => handleUpdate('insurance', v)} prefix="£"  tooltip="Monthly cost for professional indemnity, public liability, and premises insurance."
                    />
                    <InputRow label="IT Systems, PMR & SecurMed/FMD" value={state.costs.itSystems} onChange={(v) => handleUpdate('itSystems', v)} prefix="£"  tooltip="Monthly subscriptions for the Patient Medication Record (PMR) system and FMD compliance."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow label="Drug Waste & Write-offs" value={state.costs.drugWaste} onChange={(v) => handleUpdate('drugWaste', v)} prefix="£"  tooltip="Estimated monthly value of out-of-date or damaged stock that must be written off."
                    />
                    <InputRow label="Regulatory & Professional Fees" value={state.costs.regulatoryFees} onChange={(v) => handleUpdate('regulatoryFees', v)} prefix="£"  tooltip="Monthly accrual for GPhC registration fees, NPA/RPS memberships, etc."
                    />
                    <InputRow label="Marketing & Other" value={state.costs.marketing} onChange={(v) => handleUpdate('marketing', v)} prefix="£"  tooltip="Monthly budget for advertising, website hosting, and promotional materials."
                    />
                    <InputRow label="Bank Charges & Interest" value={state.costs.bankCharges} onChange={(v) => handleUpdate('bankCharges', v)} prefix="£"  tooltip="Monthly bank account fees, card machine charges, and loan interest."
                    />
                    <InputRow label="Training & CPD" value={state.costs.training} onChange={(v) => handleUpdate('training', v)} prefix="£"  tooltip="Monthly budget for staff training, first aid courses, and continuing professional development."
                    />
                    <InputRow label="Delivery / Transport" value={state.costs.delivery} onChange={(v) => handleUpdate('delivery', v)} prefix="£"  tooltip="Monthly costs for delivery vehicles, fuel, or third-party courier services."
                    />
                    <InputRow label="Accountancy & Legal" value={state.costs.accountancy} onChange={(v) => handleUpdate('accountancy', v)} prefix="£"  tooltip="Monthly accrual for accountant fees, payroll processing, and legal retainers."
                    />
                    <InputRow label="Stock Financing / Working Capital" value={state.costs.stockFinancing} onChange={(v) => handleUpdate('stockFinancing', v)} prefix="£"  tooltip="Estimated monthly cost of financing inventory (e.g., overdraft interest for drug purchasing)."
                    />
                    <InputRow label="Maintenance & Repairs" value={state.costs.maintenance} onChange={(v) => handleUpdate('maintenance', v)} prefix="£"  tooltip="Average monthly expenditure on fixing equipment, shop fitting, and general maintenance."
                    />
                    <InputRow label="Clinical Consumables" value={state.costs.clinicalConsumables} onChange={(v) => handleUpdate('clinicalConsumables', v)} prefix="£"  tooltip="Monthly cost of gloves, wipes, sharps bins, and other clinical supplies."
                    />
                    <InputRow label="Other Overheads" value={state.costs.otherOverheads} onChange={(v) => handleUpdate('otherOverheads', v)} prefix="£"  tooltip="Any other miscellaneous monthly costs not covered elsewhere."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <InputRow label="Owner / Director Monthly Drawings" value={state.costs.ownerDrawings} onChange={(v) => handleUpdate('ownerDrawings', v)} prefix="£" tooltip="Owner remuneration" />
                </SectionCard>
            </div>
        </div>
    );
};

export default CostsView;
