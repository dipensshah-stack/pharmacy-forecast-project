import React from 'react';
import { useAppContext } from '../../context/AppContext';
import SectionCard from '../ui/SectionCard';
import InputRow from '../ui/InputRow';
import { Stethoscope, HeartPulse } from 'lucide-react';

const ClinicalView: React.FC = () => {
    const { state, updateSection, outputs } = useAppContext();

    const handleUpdate = (field: keyof typeof state.clinical, value: string | boolean, isFloat = false) => {
        if (typeof value === 'boolean') {
            updateSection('clinical', { [field]: value });
        } else {
            const num = isFloat ? parseFloat(value) : parseInt(value, 10);
            updateSection('clinical', { [field]: isNaN(num) ? 0 : num });
        }
    };

    return (
        <div className="animate-fade-in">
            <h2 className="mb-8 text-gradient" style={{ fontSize: '2rem' }}>NHS Clinical Services</h2>

            <div className="dashboard-grid">
                <div className="kpi-card">
                    <span className="kpi-label">Clinical Services Revenue (Monthly)</span>
                    <span className="kpi-value">£{outputs.totalNhsClinicalRevenueMonthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    <span className="kpi-delta positive">~{(outputs.totalNhsClinicalRevenueMonthly * state.profile.monthsModelled).toLocaleString(undefined, { maximumFractionDigits: 0 })} Annual</span>
                </div>
                <div className="kpi-card">
                    <span className="kpi-label">Pharmacy First Banding (Cap)</span>
                    <span className="kpi-value">{outputs.pfCap} Consults</span>
                    <span className={`kpi-delta ${outputs.pfBundlingMet ? 'positive' : 'negative'}`}>
                        {outputs.pfBundlingMet ? 'Bundling Conditions Met' : 'Bundling NOT Met (Penalty)'}
                    </span>
                </div>
                <div className="kpi-card" style={outputs.unpaidConsultsCount > 5 ? { borderColor: 'var(--accent-warning)', borderTopWidth: '4px' } : {}}>
                    <span className="kpi-label">Unpaid PF Consultations (Above Cap)</span>
                    <span className="kpi-value text-red-400">{outputs.unpaidConsultsCount}</span>
                    <span className="kpi-delta negative">Costing £{outputs.unpaidPfConsultationsCost.toLocaleString(undefined, { maximumFractionDigits: 0 })} in lost time</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <SectionCard title="Pharmacy First & Advanced" icon={<Stethoscope size={20} className="text-gradient" />}>
                    <InputRow
                        label="Avg Monthly PF Consultations (Baseline)"
                        value={state.clinical.pfConsultationsAvg}
                        onChange={(v) => handleUpdate('pfConsultationsAvg', v)}
                        tooltip="Determines your Band & monthly cap"
                    />
                    <InputRow
                        label="Pharmacy First Consultation Fee"
                        value={state.clinical.pfConsultationFee}
                        onChange={(v) => handleUpdate('pfConsultationFee', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The fixed NHS fee paid per Pharmacy First consultation."
                    />
                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                        <label className="form-label" style={{ marginBottom: 0 }}>All bundling conditions met?</label>
                        <input
                            type="checkbox"
                            checked={state.clinical.pfBundlingMet}
                            onChange={(e) => handleUpdate('pfBundlingMet', e.target.checked)}
                            style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--accent-primary)' }}
                        />
                    </div>

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow
                        label="Hypertension Case-Finding eligible patients/month"
                        value={state.clinical.htEligiblePatients}
                        onChange={(v) => handleUpdate('htEligiblePatients', v)}
                     tooltip="Average number of eligible patients identified per month for the Hypertension service."
                    />
                    <InputRow
                        label="ABPM completions per month"
                        value={state.clinical.abpmCompletions}
                        onChange={(v) => handleUpdate('abpmCompletions', v)}
                     tooltip="Average number of 24-hour ambulatory blood pressure monitoring (ABPM) setups completed monthly."
                    />
                    <InputRow
                        label="BP Checks (non-ABPM) per month"
                        value={state.clinical.bpChecks}
                        onChange={(v) => handleUpdate('bpChecks', v)}
                     tooltip="Average number of standard clinic blood pressure checks performed per month."
                    />
                    <InputRow
                        label="Contraception consultations per month"
                        value={state.clinical.contraceptionConsults}
                        onChange={(v) => handleUpdate('contraceptionConsults', v)}
                     tooltip="Average number of oral contraception service consultations completed monthly."
                    />
                </SectionCard>

                <SectionCard title="Other Essential & Clinical Services" icon={<HeartPulse size={20} className="text-gradient" />}>
                    <InputRow
                        label="NMS — new consultations per month"
                        value={state.clinical.nmsNewConsults}
                        onChange={(v) => handleUpdate('nmsNewConsults', v)}
                     tooltip="Average number of New Medicine Service (NMS) initial consultations per month."
                    />
                    <InputRow
                        label="NMS — follow-up completions per month"
                        value={state.clinical.nmsFollowUps}
                        onChange={(v) => handleUpdate('nmsFollowUps', v)}
                     tooltip="Average number of completed NMS interventions (follow-ups/check-ins) per month."
                    />
                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow
                        label="Flu vaccinations — peak seasonal month"
                        value={state.clinical.fluVaccinations}
                        onChange={(v) => handleUpdate('fluVaccinations', v)}
                     tooltip="Number of flu vaccines administered during the busiest winter month."
                    />
                    <InputRow
                        label="COVID-19 vaccinations per campaign month"
                        value={state.clinical.covidVaccinations}
                        onChange={(v) => handleUpdate('covidVaccinations', v)}
                     tooltip="Average number of COVID-19 jabs administered per month during active campaigns."
                    />
                    <InputRow
                        label="Childhood Flu vaccinations per season"
                        value={state.clinical.childhoodFluVaccinations}
                        onChange={(v) => handleUpdate('childhoodFluVaccinations', v)}
                     tooltip="Total number of nasal flu vaccines administered to children across the season."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow
                        label="DMS completions per month"
                        value={state.clinical.dmsCompletions}
                        onChange={(v) => handleUpdate('dmsCompletions', v)}
                     tooltip="Average number of Discharge Medicines Service (DMS) referrals completed monthly."
                    />
                    <InputRow
                        label="Smoking Cessation referrals per month"
                        value={state.clinical.smokingCessationReferrals}
                        onChange={(v) => handleUpdate('smokingCessationReferrals', v)}
                     tooltip="Average number of advanced smoking cessation referrals actioned monthly."
                    />
                    <InputRow
                        label="EHC consultations per month"
                        value={state.clinical.ehcConsultations}
                        onChange={(v) => handleUpdate('ehcConsultations', v)}
                     tooltip="Average number of emergency hormonal contraception (EHC) consultations per month."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow
                        label="PQS Annual Payment"
                        value={state.clinical.pqsAnnualPayment}
                        onChange={(v) => handleUpdate('pqsAnnualPayment', v)}
                        prefix="£"
                     tooltip="Total expected annual payment from the Pharmacy Quality Scheme (PQS)."
                    />
                    <InputRow
                        label="Locally Commissioned Services — monthly"
                        value={state.clinical.locallyCommissionedServices}
                        onChange={(v) => handleUpdate('locallyCommissionedServices', v)}
                        prefix="£"
                     tooltip="Average monthly income from local services (e.g. supervised consumption, minor ailments)."
                    />
                </SectionCard>
            </div>
        </div>
    );
};

export default ClinicalView;
