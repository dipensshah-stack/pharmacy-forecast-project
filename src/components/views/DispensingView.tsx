import React from 'react';
import { useAppContext } from '../../context/AppContext';
import SectionCard from '../ui/SectionCard';
import InputRow from '../ui/InputRow';
import { Pill, Activity } from 'lucide-react';

const DispensingView: React.FC = () => {
    const { state, updateSection, outputs } = useAppContext();

    const handleUpdate = (field: keyof typeof state.dispensing, value: string, isFloat = false) => {
        const num = isFloat ? parseFloat(value) : parseInt(value, 10);
        updateSection('dispensing', { [field]: isNaN(num) ? 0 : num });
    };

    return (
        <div className="animate-fade-in">
            <h2 className="mb-8 text-gradient" style={{ fontSize: '2rem' }}>NHS Dispensing</h2>

            <div className="dashboard-grid">
                <div className="kpi-card">
                    <span className="kpi-label">Dispensing Net Revenue (Monthly)</span>
                    <span className="kpi-value">£{outputs.totalNhsDispensingNetRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    <span className="kpi-delta positive">~{(outputs.totalNhsDispensingNetRevenue * state.profile.monthsModelled).toLocaleString(undefined, { maximumFractionDigits: 0 })} Annual</span>
                </div>
                <div className="kpi-card">
                    <span className="kpi-label">Staff Cost per Item Dispensed</span>
                    <span className="kpi-value">£{outputs.staffCostPerItem.toFixed(2)}</span>
                    <span className={`kpi-delta ${outputs.staffCostPerItem > 1.8 ? 'negative' : 'positive'}`}>
                        Benchmark: £1.50 - £1.80
                    </span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <SectionCard title="Core Dispensing" icon={<Pill size={20} className="text-gradient" />}>
                    <InputRow
                        label="Monthly NHS Script Items Dispensed"
                        value={state.dispensing.monthlyItems}
                        onChange={(v) => handleUpdate('monthlyItems', v)}
                        tooltip="National avg ~6,000-8,000/month for independent pharmacy"
                    />
                    <InputRow
                        label="Average Items per Prescription"
                        value={state.dispensing.itemsPerRx}
                        onChange={(v) => handleUpdate('itemsPerRx', v, true)}
                        step="0.1"
                     tooltip="Average number of individual items written on a single prescription form."
                    />
                    <InputRow
                        label="Dispensing Fee per Item"
                        value={state.dispensing.dispensingFee}
                        onChange={(v) => handleUpdate('dispensingFee', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The standard NHS fee paid for dispensing a prescribed item."
                    />
                    <InputRow
                        label="Container Allowance per Item"
                        value={state.dispensing.containerAllowance}
                        onChange={(v) => handleUpdate('containerAllowance', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The NHS allowance paid per item to cover the cost of bottles, boxes, etc."
                    />
                    <InputRow
                        label="Avg Discount Deducted per Item"
                        value={state.dispensing.discountDeducted}
                        onChange={(v) => handleUpdate('discountDeducted', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The average NHS clawback (discount deduction) applied per item."
                    />
                    <InputRow
                        label="Avg Gross Ingredient Cost per Item"
                        value={state.dispensing.grossIngredientCost}
                        onChange={(v) => handleUpdate('grossIngredientCost', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The average list price of the medicines dispensed per item."
                    />
                    <InputRow
                        label="Avg Buying Margin on Ingredient Cost"
                        value={state.dispensing.buyingMargin}
                        onChange={(v) => handleUpdate('buyingMargin', v, true)}
                        step="0.001" tooltip="Enter as decimal (e.g. 0.055 for 5.5%)"
                    />
                    <InputRow
                        label="Monthly Price Concession Top-up Income"
                        value={state.dispensing.priceConcession}
                        onChange={(v) => handleUpdate('priceConcession', v)}
                        prefix="£"
                     tooltip="Average monthly retrospective top-up payment for items dispensed at a loss."
                    />
                    <InputRow
                        label="% of Items Qualifying for Dispensing Fee"
                        value={state.dispensing.qualifyingItemPercent}
                        onChange={(v) => handleUpdate('qualifyingItemPercent', v, true)}
                        step="0.01" tooltip="Enter as decimal (e.g. 0.85)"
                    />
                </SectionCard>

                <SectionCard title="Advanced & Tariff Sub-Categories" icon={<Activity size={20} className="text-gradient" />}>
                    <InputRow
                        label="Repeat Dispensing Monthly Items"
                        value={state.dispensing.repeatDispensingItems}
                        onChange={(v) => handleUpdate('repeatDispensingItems', v)}
                     tooltip="Average number of items dispensed via electronic Repeat Dispensing (eRD) each month."
                    />
                    <InputRow
                        label="Appliance Use Reviews (AURs) per month"
                        value={state.dispensing.aurCount}
                        onChange={(v) => handleUpdate('aurCount', v)}
                     tooltip="Average number of AURs completed for patients with stoma or continence appliances."
                    />
                    <InputRow
                        label="Expensive Prescription Fee income (monthly)"
                        value={state.dispensing.expensivePrescriptionFee}
                        onChange={(v) => handleUpdate('expensivePrescriptionFee', v)}
                        prefix="£"
                     tooltip="Average monthly income from NHS fees for processing exceptionally high-cost items."
                    />
                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <h3 className="form-label" style={{ fontSize: '1rem', color: 'var(--accent-primary)', marginBottom: '1rem' }}>FP10MDA & CD Fees</h3>
                    <InputRow
                        label="FP10MDA instalment patients per month"
                        value={state.dispensing.fp10mdaPatients}
                        onChange={(v) => handleUpdate('fp10mdaPatients', v)}
                     tooltip="Average number of substance misuse patients receiving supervised or daily dispensed meds."
                    />
                    <InputRow
                        label="Avg instalments (pick-ups) per patient/month"
                        value={state.dispensing.avgInstalments}
                        onChange={(v) => handleUpdate('avgInstalments', v)}
                     tooltip="Average number of times an FP10MDA patient visits the pharmacy per month."
                    />
                    <InputRow
                        label="CD Fee per instalment"
                        value={state.dispensing.cdFee}
                        onChange={(v) => handleUpdate('cdFee', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The NHS fee paid for dispensing Schedule 2 & 3 Controlled Drugs."
                    />
                    <InputRow
                        label="Methadone Item Level Fee per FP10MDA"
                        value={state.dispensing.methadoneItemFee}
                        onChange={(v) => handleUpdate('methadoneItemFee', v, true)}
                        prefix="£" step="0.01"
                     tooltip="The specific NHS fee paid per item for methadone oral liquid."
                    />
                    <InputRow
                        label="Avg packaged dose fees per patient/month"
                        value={state.dispensing.packagedDoseFees}
                        onChange={(v) => handleUpdate('packagedDoseFees', v, true)}
                        prefix="£" step="0.01"
                     tooltip="Average monthly NHS fees earned for preparing daily packaged doses."
                    />
                    <div className="mt-4 mb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }} />
                    <InputRow
                        label="Specials (SP) items dispensed per month"
                        value={state.dispensing.specialsItems}
                        onChange={(v) => handleUpdate('specialsItems', v)}
                     tooltip="Average number of unlicensed 'Specials' items dispensed monthly."
                    />
                    <InputRow
                        label="Avg SP margin per item"
                        value={state.dispensing.specialsMargin}
                        onChange={(v) => handleUpdate('specialsMargin', v, true)}
                        prefix="£"
                     tooltip="Average profit margin earned on dispensing unlicensed 'Specials'."
                    />
                </SectionCard>
            </div>
        </div>
    );
};

export default DispensingView;
