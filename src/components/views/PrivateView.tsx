import React from 'react';
import { useAppContext } from '../../context/AppContext';
import SectionCard from '../ui/SectionCard';
import InputRow from '../ui/InputRow';
import { Store, ShoppingBag } from 'lucide-react';

const PrivateView: React.FC = () => {
    const { state, updateSection, outputs } = useAppContext();

    const handleUpdate = (field: keyof typeof state.privateOtc, value: string, isFloat = false) => {
        const num = isFloat ? parseFloat(value) : parseInt(value, 10);
        updateSection('privateOtc', { [field]: isNaN(num) ? 0 : num });
    };

    return (
        <div className="animate-fade-in">
            <h2 className="mb-8 text-gradient" style={{ fontSize: '2rem' }}>Private & OTC</h2>

            <div className="dashboard-grid">
                <div className="kpi-card">
                    <span className="kpi-label">Private & OTC Net Contribution (Monthly)</span>
                    <span className="kpi-value">£{outputs.totalPrivateOtcNetContribution.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    <span className="kpi-delta positive">~{(outputs.totalPrivateOtcNetContribution * state.profile.monthsModelled).toLocaleString(undefined, { maximumFractionDigits: 0 })} Annual</span>
                </div>
                <div className="kpi-card">
                    <span className="kpi-label">% of Total Revenue</span>
                    <span className="kpi-value">{outputs.privateRevenueRatio.toFixed(1)}%</span>
                    <span className={`kpi-delta ${outputs.privateRevenueRatio > 10 ? 'positive' : 'negative'}`}>
                        Benchmark: &gt;10%
                    </span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <SectionCard title="Private Clinical Services" icon={<StethoscopeIcon />}>
                    <InputRow
                        label="Private consultations per month"
                        value={state.privateOtc.privateConsultations}
                        onChange={(v) => handleUpdate('privateConsultations', v)}
                     tooltip="Average number of private (non-NHS) GP or clinical consultations monthly."
                    />
                    <InputRow
                        label="Avg private consultation fee"
                        value={state.privateOtc.privateConsultationFee}
                        onChange={(v) => handleUpdate('privateConsultationFee', v, true)}
                        prefix="£"
                     tooltip="Average fee charged to the patient for a private clinical consultation."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow label="Travel vaccinations per month" value={state.privateOtc.travelVaccinations} onChange={(v) => handleUpdate('travelVaccinations', v)}  tooltip="Average number of travel clinic vaccinations administered per month."
                    />
                    <InputRow label="Avg travel vaccine revenue per admin" value={state.privateOtc.travelVaccinationRevenue} onChange={(v) => handleUpdate('travelVaccinationRevenue', v, true)} prefix="£"  tooltip="Average gross revenue generated per travel vaccination administered."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow label="Weight management consultations/month" value={state.privateOtc.weightManagementConsults} onChange={(v) => handleUpdate('weightManagementConsults', v)}  tooltip="Average number of private weight loss service consultations monthly."
                    />
                    <InputRow label="Avg weight management revenue per consult" value={state.privateOtc.weightManagementRevenue} onChange={(v) => handleUpdate('weightManagementRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per weight management consultation including medication."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />

                    <InputRow label="Erectile Dysfunction consultations/month" value={state.privateOtc.edConsultations} onChange={(v) => handleUpdate('edConsultations', v)}  tooltip="Average number of private ED service consultations per month."
                    />
                    <InputRow label="Avg ED consultation revenue" value={state.privateOtc.edRevenue} onChange={(v) => handleUpdate('edRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per private ED supply."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <InputRow label="Hair Loss consultations/month" value={state.privateOtc.hairLossConsultations} onChange={(v) => handleUpdate('hairLossConsultations', v)}  tooltip="Average number of private hair loss service consultations per month."
                    />
                    <InputRow label="Avg Hair Loss revenue per consult" value={state.privateOtc.hairLossRevenue} onChange={(v) => handleUpdate('hairLossRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per private hair loss supply."
                    />
                </SectionCard>

                <SectionCard title="More Services & OTC Retail" icon={<ShoppingBag size={20} className="text-gradient" />}>
                    <InputRow label="Skincare / Acne consultations/month" value={state.privateOtc.skincareConsultations} onChange={(v) => handleUpdate('skincareConsultations', v)}  tooltip="Average number of private skincare consultations per month."
                    />
                    <InputRow label="Avg Skincare revenue per consult" value={state.privateOtc.skincareRevenue} onChange={(v) => handleUpdate('skincareRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per private skincare treatment supply."
                    />

                    <InputRow label="Allergy Testing & Treatment per month" value={state.privateOtc.allergyTesting} onChange={(v) => handleUpdate('allergyTesting', v)}  tooltip="Average number of private allergy testing consultations per month."
                    />
                    <InputRow label="Avg Allergy revenue per consult" value={state.privateOtc.allergyTestingRevenue} onChange={(v) => handleUpdate('allergyTestingRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per private allergy test/treatment."
                    />

                    <InputRow label="Private Chickenpox Vaccinations/month" value={state.privateOtc.chickenpoxVaccinations} onChange={(v) => handleUpdate('chickenpoxVaccinations', v)}  tooltip="Average number of private chickenpox vaccines administered monthly."
                    />
                    <InputRow label="Avg Chickenpox vaccine revenue" value={state.privateOtc.chickenpoxVaccinationRevenue} onChange={(v) => handleUpdate('chickenpoxVaccinationRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per private chickenpox vaccination."
                    />

                    <InputRow label="Ear Infection Test 'n' Treat per month" value={state.privateOtc.earInfectionTestTreat} onChange={(v) => handleUpdate('earInfectionTestTreat', v)}  tooltip="Average number of private ear infection consultations (TympaHealth, etc) monthly."
                    />
                    <InputRow label="Avg Ear Infection revenue per consult" value={state.privateOtc.earInfectionRevenue} onChange={(v) => handleUpdate('earInfectionRevenue', v, true)} prefix="£"  tooltip="Average gross revenue per private ear infection consultation/treatment."
                    />

                    <InputRow label="Strep A / UTI Test 'n' Treat per month" value={state.privateOtc.strepA_UTI_TestTreat} onChange={(v) => handleUpdate('strepA_UTI_TestTreat', v)}  tooltip="Average number of private Strep A throat swabs or UTI test 'n' treat consults monthly."
                    />
                    <InputRow label="Avg Strep A / UTI revenue per consult" value={state.privateOtc.strepA_UTI_Revenue} onChange={(v) => handleUpdate('strepA_UTI_Revenue', v, true)} prefix="£"  tooltip="Average gross revenue per private Strep A/UTI test and treatment."
                    />

                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <h3 className="form-label" style={{ fontSize: '1rem', color: 'var(--accent-primary)', marginBottom: '1rem' }}>Retail & OTC</h3>
                    <InputRow label="OTC retail sales — monthly gross revenue" value={state.privateOtc.otcGrossRevenue} onChange={(v) => handleUpdate('otcGrossRevenue', v, true)} prefix="£"  tooltip="Average monthly over-the-counter gross retail sales."
                    />
                    <InputRow label="OTC gross margin" value={state.privateOtc.otcGrossMargin} onChange={(v) => handleUpdate('otcGrossMargin', v, true)} step="0.01"  tooltip="Average profit margin on over-the-counter retail sales (e.g. 0.35 for 35%)."
                    />
                    <InputRow label="Dispensing Appliances monthly revenue" value={state.privateOtc.applianceRevenue} onChange={(v) => handleUpdate('applianceRevenue', v, true)} prefix="£"  tooltip="Average monthly revenue from privately dispensed mobility/living aids."
                    />
                    <InputRow label="Appliance gross margin" value={state.privateOtc.applianceMargin} onChange={(v) => handleUpdate('applianceMargin', v, true)} step="0.01"  tooltip="Average profit margin on privately dispensed appliances."
                    />
                </SectionCard>
            </div>
        </div>
    );
};

const StethoscopeIcon = () => <Store size={20} className="text-gradient" />;

export default PrivateView;
