import React from 'react';
import { useAppContext } from '../../context/AppContext';
import SectionCard from '../ui/SectionCard';
import InputRow from '../ui/InputRow';
import { Settings, Calculator } from 'lucide-react';

const AssumptionsView: React.FC = () => {
    const { state, updateSection } = useAppContext();

    const handleUpdateAssumptions = (field: keyof typeof state.assumptions, value: string, isFloat = false) => {
        const num = isFloat ? parseFloat(value) : parseInt(value, 10);
        updateSection('assumptions', { [field]: isNaN(num) ? 0 : num });
    };

    const handleUpdateTax = (field: keyof typeof state.taxation, value: string, isFloat = false) => {
        const num = isFloat ? parseFloat(value) : parseInt(value, 10);
        updateSection('taxation', { [field]: isNaN(num) ? 0 : num });
    };

    const handleUpdateProfile = (field: keyof typeof state.profile, value: string | number) => {
        updateSection('profile', { [field]: value });
    };

    return (
        <div className="animate-fade-in">
            <h2 className="mb-8 text-gradient" style={{ fontSize: '2rem' }}>Assumptions & Setup</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <SectionCard title="Pharmacy Profile" icon={<Settings size={20} className="text-gradient" />}>
                    <div className="form-group">
                        <label className="form-label">Pharmacy Name</label>
                        <input
                            type="text"
                            className="form-input"
                            value={state.profile.pharmacyName}
                            onChange={(e) => handleUpdateProfile('pharmacyName', e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Financial Year</label>
                        <input
                            type="text"
                            className="form-input"
                            value={state.profile.financialYear}
                            onChange={(e) => handleUpdateProfile('financialYear', e.target.value)}
                        />
                    </div>
                    <InputRow
                        label="Months Modelled"
                        value={state.profile.monthsModelled}
                        onChange={(v) => handleUpdateProfile('monthsModelled', parseInt(v, 10) || 12)}
                        tooltip="12 = full year; use fewer for part-year projections"
                    />
                </SectionCard>

                <SectionCard title="Macro & Scenario Assumptions" icon={<Calculator size={20} className="text-gradient" />}>
                    <InputRow label="CPCF Funding Uplift Assumption (% pa)" value={state.assumptions.cpcfUplift} onChange={(v) => handleUpdateAssumptions('cpcfUplift', v, true)} step="0.01"  tooltip="Annual change in core NHS funding."
                    />
                    <InputRow label="Generic Drug Cost Inflation (% pa)" value={state.assumptions.genericInflation} onChange={(v) => handleUpdateAssumptions('genericInflation', v, true)} step="0.01"  tooltip="Expected average inflation in purchasing generic medicines."
                    />
                    <InputRow label="Script Volume Growth (% pa)" value={state.assumptions.scriptGrowth} onChange={(v) => handleUpdateAssumptions('scriptGrowth', v, true)} step="0.01"  tooltip="Expected annual percentage change in prescription volume."
                    />
                    <InputRow label="Workforce Cost Inflation (% pa)" value={state.assumptions.workforceInflation} onChange={(v) => handleUpdateAssumptions('workforceInflation', v, true)} step="0.01"  tooltip="Expected annual growth in staff wages (e.g., National Minimum Wage increase)."
                    />
                    <InputRow label="Rent & Property Cost Inflation (% pa)" value={state.assumptions.rentInflation} onChange={(v) => handleUpdateAssumptions('rentInflation', v, true)} step="0.01"  tooltip="Expected annual percentage increase for business rates, rent, etc."
                    />
                    <InputRow label="% of Reimbursable PF Consultations Rejected/Unpaid" value={state.assumptions.pfRejectionRate} onChange={(v) => handleUpdateAssumptions('pfRejectionRate', v, true)} step="0.01"  tooltip="Percentage of Pharmacy First claims that the NHS rejects or refuses to pay."
                    />
                    <InputRow label="£2bn Funding Gap — % Closed by Negotiation" value={state.assumptions.fundingGapClosure} onChange={(v) => handleUpdateAssumptions('fundingGapClosure', v, true)} step="0.01"  tooltip="Percentage of the estimated £2bn shortage that is recovered via new contracts."
                    />
                    <InputRow label="Unremunerated Admin Hours per Week" value={state.assumptions.unremuneratedAdminHours} onChange={(v) => handleUpdateAssumptions('unremuneratedAdminHours', v)}  tooltip="Number of hours per week spent by pharmacists on unpaid administrative work."
                    />
                    <InputRow label="Pharmacist Hours in Clinical Services (%)" value={state.assumptions.pharmacistClinicalHoursPerc} onChange={(v) => handleUpdateAssumptions('pharmacistClinicalHoursPerc', v, true)} step="0.01"  tooltip="Percentage of the pharmacist's total time spent delivering clinical services rather than dispensing."
                    />
                </SectionCard>

                <SectionCard title="Taxation" icon={<Calculator size={20} className="text-gradient" />}>
                    <div className="form-group">
                        <label className="form-label">Business Structure (1=Ltd Co, 2=Sole Trader/Partnership)</label>
                        <select
                            className="form-input"
                            value={state.taxation.businessStructure}
                            onChange={(e) => handleUpdateTax('businessStructure', e.target.value)}
                        >
                            <option value="1">1 (Limited company)</option>
                            <option value="2">2 (Sole trader/partnership)</option>
                        </select>
                    </div>
                    <InputRow label="Corporation Tax Rate (%)" value={state.taxation.corpTaxRate} onChange={(v) => handleUpdateTax('corpTaxRate', v, true)} step="0.01"  tooltip="The active UK corporation tax rate applicable to this business size (e.g. 19% or 25%)."
                    />
                    <InputRow label="VAT Registration Threshold" value={state.taxation.vatRegistrationThreshold} onChange={(v) => handleUpdateTax('vatRegistrationThreshold', v)} prefix="£"  tooltip="The current HMRC rolling 12-month turnover threshold above which VAT registration is required."
                    />
                    <InputRow label="Estimated OTC VAT Standard-Rated Sales (%)" value={state.taxation.otcVatStandardRatedSales} onChange={(v) => handleUpdateTax('otcVatStandardRatedSales', v, true)} step="0.01"  tooltip="Proportion of OTC/retail sales that are subject to 20% standard VAT."
                    />
                    <InputRow label="Estimated Input VAT Recovery Rate (%)" value={state.taxation.inputVatRecoveryRate} onChange={(v) => handleUpdateTax('inputVatRecoveryRate', v, true)} step="0.01"  tooltip="The estimated proportion of VAT paid on purchases that can be reclaimed."
                    />
                </SectionCard>
            </div>
        </div>
    );
};

export default AssumptionsView;
