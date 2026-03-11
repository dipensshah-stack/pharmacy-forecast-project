import type { AppState } from '../types';

export function calculateOutputs(state: AppState) {
    const { dispensing, clinical, privateOtc, costs, assumptions, taxation, additional, privateCogs } = state;

    // ==== 1. NHS DISPENSING ====
    const dispensingFeeIncome = dispensing.monthlyItems * dispensing.qualifyingItemPercent * dispensing.dispensingFee;
    const containerAllowanceIncome = dispensing.monthlyItems * dispensing.containerAllowance;
    const gic = dispensing.monthlyItems * dispensing.grossIngredientCost;
    const buyingMarginGic = gic * dispensing.buyingMargin;
    const priceConcessionTopUp = dispensing.priceConcession;

    const repeatDispensingFee = dispensing.repeatDispensingItems * 0.09;
    const aurs = dispensing.aurCount * 28;
    const expensiveRxFee = dispensing.expensivePrescriptionFee;

    // DT Fees
    const fp10mdaCdfFee = dispensing.fp10mdaPatients * dispensing.avgInstalments * (dispensing.dispensingFee + dispensing.cdFee);
    const methadoneItemFee = dispensing.fp10mdaPatients * 2 * dispensing.methadoneItemFee; // assuming 2 forms/mo
    const packagedDoseFees = dispensing.fp10mdaPatients * dispensing.packagedDoseFees;
    const specialsMarginIncome = dispensing.specialsItems * dispensing.specialsMargin;
    const stomaCustomisation = dispensing.stomaCustomisationFees;

    const nhsEstablishment = additional.nhsEstablishmentPayment;

    const totalNhsDispensingNetRevenue =
        dispensingFeeIncome +
        containerAllowanceIncome +
        buyingMarginGic +
        priceConcessionTopUp +
        repeatDispensingFee +
        aurs +
        expensiveRxFee +
        fp10mdaCdfFee +
        methadoneItemFee +
        packagedDoseFees +
        specialsMarginIncome +
        stomaCustomisation +
        nhsEstablishment;

    // ==== 2. CLINICAL SERVICES ====
    // Pharmacy First Banding logic
    let pfBandCap = 0;
    let pfBaselineVal = 0;
    if (clinical.pfConsultationsAvg < 20) {
        pfBandCap = 38;
        pfBaselineVal = 0;
    } else if (clinical.pfConsultationsAvg < 30) {
        pfBandCap = 51;
        pfBaselineVal = 1000;
    } else if (clinical.pfConsultationsAvg < 35) {
        pfBandCap = 67;
        pfBaselineVal = 1000;
    } else if (clinical.pfConsultationsAvg <= 42) {
        pfBandCap = 91;
        pfBaselineVal = 1000;
    } else {
        pfBandCap = 149; // arbitrary high band if not specified exactly
        pfBaselineVal = 1000;
    }

    const reimbursedConsults = Math.min(clinical.pfConsultationsAvg, pfBandCap) * (1 - assumptions.pfRejectionRate);
    const unpaidConsults = Math.max(0, clinical.pfConsultationsAvg - Math.min(clinical.pfConsultationsAvg, pfBandCap));
    const pfConsultationIncome = reimbursedConsults * clinical.pfConsultationFee;
    const pfBaselinePayment = clinical.pfBundlingMet ? pfBaselineVal : 0;
    const pfTotal = pfConsultationIncome + pfBaselinePayment;

    const hypertensionCaseFinding = clinical.htEligiblePatients * 15;
    const abpmIncome = clinical.abpmCompletions * 50.85;
    const bpChecksIncome = clinical.bpChecks * clinical.bpCheckFee;
    const hypertensionBpTotal = hypertensionCaseFinding + abpmIncome + bpChecksIncome;

    const contraceptionIncome = clinical.contraceptionConsults * clinical.contraceptionFee;
    const nmsIncome = (clinical.nmsNewConsults + clinical.nmsFollowUps) * clinical.nmsFee;

    const fluAnnual = clinical.fluVaccinations * clinical.fluVaccinationFee * 4; // 4 peak months
    const covidAnnual = clinical.covidVaccinations * clinical.covidVaccinationFee * 3; // 3 campaign months
    const vaccinationAnnual = fluAnnual + covidAnnual;
    const vaccinationSmoothedMonthly = vaccinationAnnual / 12;
    const dmsIncome = clinical.dmsCompletions * clinical.dmsFee;
    const smokingCessationIncome = clinical.smokingCessationReferrals * clinical.smokingCessationFee;
    const ehcIncome = clinical.ehcConsultations * clinical.ehcFee;

    // PQS and annual stuff
    const pqsMonthly = clinical.pqsAnnualPayment / 12;
    const childhoodFluMonthly = (clinical.childhoodFluVaccinations * 12.73) / 12; // Smoothing seasonality
    const pqsChildLcsTotal = pqsMonthly + childhoodFluMonthly + clinical.locallyCommissionedServices;

    const supervisedConsumptionLcs = clinical.supervisedConsumptionIncome;
    const needleExchangeIncome = clinical.needleExchangeIncome;

    const totalNhsClinicalRevenueMonthly =
        pfTotal +
        hypertensionBpTotal +
        contraceptionIncome +
        nmsIncome +
        vaccinationSmoothedMonthly +
        dmsIncome +
        smokingCessationIncome +
        ehcIncome +
        pqsChildLcsTotal +
        supervisedConsumptionLcs +
        needleExchangeIncome;

    // ==== 3. PRIVATE & OTC ====
    const privateConsultRevenue = privateOtc.privateConsultations * privateOtc.privateConsultationFee;
    const travelVaccineRevenue = privateOtc.travelVaccinations * privateOtc.travelVaccinationRevenue;
    const weightManagementRevenue = privateOtc.weightManagementConsults * privateOtc.weightManagementRevenue;
    const edRevenue = privateOtc.edConsultations * privateOtc.edRevenue;
    const hairLossRevenue = privateOtc.hairLossConsultations * privateOtc.hairLossRevenue;
    const skincareRevenue = privateOtc.skincareConsultations * privateOtc.skincareRevenue;
    const allergyRevenue = privateOtc.allergyTesting * privateOtc.allergyTestingRevenue;
    const chickenpoxRevenue = privateOtc.chickenpoxVaccinations * privateOtc.chickenpoxVaccinationRevenue;
    const earInfectionRevenue = privateOtc.earInfectionTestTreat * privateOtc.earInfectionRevenue;
    const strepUtiRevenue = privateOtc.strepA_UTI_TestTreat * privateOtc.strepA_UTI_Revenue;
    const otherPrivateRevenue = privateOtc.otherPrivateIncome;

    const totalPrivateServices = privateConsultRevenue + travelVaccineRevenue + weightManagementRevenue + edRevenue + hairLossRevenue + skincareRevenue + allergyRevenue + chickenpoxRevenue + earInfectionRevenue + strepUtiRevenue + otherPrivateRevenue;

    // COGS for private services
    const privateConsultCogs = -(privateConsultRevenue * privateCogs.privateConsultCogs);
    const travelVaccineCogs = -(travelVaccineRevenue * privateCogs.travelVaccinationCogs);
    const weightManagementCogs = -(weightManagementRevenue * privateCogs.weightManagementCogs);
    const edCogs = -(edRevenue * privateCogs.edCogs);
    const hairLossCogs = -(hairLossRevenue * privateCogs.hairLossCogs);
    const skincareCogs = -(skincareRevenue * privateCogs.skincareCogs);
    const allergyCogs = -(allergyRevenue * privateCogs.allergyCogs);
    const chickenpoxCogs = -(chickenpoxRevenue * privateCogs.chickenpoxCogs);
    const earInfectionCogs = -(earInfectionRevenue * privateCogs.earInfectionCogs);
    const strepUtiCogs = -(strepUtiRevenue * privateCogs.strepUCogs);
    const otherPrivateCogsVal = -(otherPrivateRevenue * privateCogs.otherPrivateCogs);

    const totalPrivateCogs = privateConsultCogs + travelVaccineCogs + weightManagementCogs + edCogs + hairLossCogs + skincareCogs + allergyCogs + chickenpoxCogs + earInfectionCogs + strepUtiCogs + otherPrivateCogsVal;

    const privateServicesNetMargin = totalPrivateServices + totalPrivateCogs;

    // OTC
    // Formula: Inputs!B59*(1-Inputs!B130)+Inputs!B59*Inputs!B130/1.2 => std rate stripped of VAT
    const otcNetOfVat = privateOtc.otcGrossRevenue * (1 - taxation.otcVatStandardRatedSales) + privateOtc.otcGrossRevenue * taxation.otcVatStandardRatedSales / 1.2;
    const otcGrossMarginVal = otcNetOfVat * privateOtc.otcGrossMargin;

    const applianceGrossMarginVal = privateOtc.applianceRevenue * privateOtc.applianceMargin;

    const totalPrivateOtcNetContribution = privateServicesNetMargin + otcGrossMarginVal + applianceGrossMarginVal;


    // ==== 4. TOTAL REVENUE & COSTS ====
    const interestIncome = additional.interestIncome;

    const totalRevenue = totalNhsDispensingNetRevenue + totalNhsClinicalRevenueMonthly + totalPrivateOtcNetContribution + interestIncome;

    const locumCost = costs.locumHoursWk * 4.33 * costs.locumRate;

    let employerOnCosts = 0;
    if (state.employerOnCostsApplies) {
        employerOnCosts = (costs.employedPharmacistCost + costs.technicianCost + costs.dispensingAssistantCost) * (state.employerOnCostsMultiplier - 1); // 16.8%
    }

    const cqcInspectionFees = additional.cqcInspectionFees;
    const unreimbursedMDS = additional.unreimbursedMDS;

    const totalOperatingCosts =
        costs.employedPharmacistCost +
        locumCost +
        costs.technicianCost +
        costs.dispensingAssistantCost +
        employerOnCosts +
        costs.rent +
        costs.businessRates +
        costs.utilities +
        costs.insurance +
        costs.itSystems +
        costs.drugWaste +
        costs.regulatoryFees +
        costs.marketing +
        costs.bankCharges +
        costs.training +
        costs.delivery +
        costs.accountancy +
        costs.stockFinancing +
        costs.maintenance +
        costs.clinicalConsumables +
        costs.otherOverheads +
        unreimbursedMDS +
        cqcInspectionFees;

    const ebitda = totalRevenue - totalOperatingCosts;

    const ebit = ebitda - additional.depreciationAmortisation;
    const taxableProfit = ebit; // Same as EBIT before drawings

    // Corp Tax Est
    let corpTaxMonthly = 0;
    if (taxableProfit > 0 && taxation.businessStructure === 1) {
        const annualProfit = taxableProfit * state.profile.monthsModelled;
        if (annualProfit > 250000) {
            corpTaxMonthly = (annualProfit * 0.25) / state.profile.monthsModelled;
        } else if (annualProfit <= 50000) {
            corpTaxMonthly = (annualProfit * 0.19) / state.profile.monthsModelled;
        } else {
            // Apply Marginal Relief fraction of 3/200 (0.015)
            corpTaxMonthly = (annualProfit * 0.25 - (250000 - annualProfit) * 0.015) / state.profile.monthsModelled;
        }
    }

    const netProfitAfterDrawings = taxableProfit - corpTaxMonthly - costs.ownerDrawings - additional.goodwillLoanRepayment;

    // Hidden costs
    const costOfUnpaidConsults = unpaidConsults * clinical.pfConsultationFee;
    const unremuneratedAdmin = assumptions.unremuneratedAdminHours * 4.33 * costs.locumRate;
    const trueNetPosition = netProfitAfterDrawings - costOfUnpaidConsults - unremuneratedAdmin;

    // ==== YEAR 2 PROJECTION ====
    // Revenue
    const y2NhsRev = (totalNhsDispensingNetRevenue + totalNhsClinicalRevenueMonthly) * (1 + assumptions.cpcfUplift) * (1 + assumptions.scriptGrowth);
    const y2PrivateRev = (privateServicesNetMargin + otcGrossMarginVal + applianceGrossMarginVal + interestIncome) * (1 + assumptions.scriptGrowth);
    const y2TotalRev = y2NhsRev + y2PrivateRev;

    // Costs
    const staffCosts = costs.employedPharmacistCost + locumCost + costs.technicianCost + costs.dispensingAssistantCost + employerOnCosts;
    const propertyCosts = costs.rent + costs.businessRates;
    const otherCosts = totalOperatingCosts - staffCosts - propertyCosts;

    const y2StaffCosts = staffCosts * (1 + assumptions.workforceInflation);
    const y2PropertyCosts = propertyCosts * (1 + assumptions.rentInflation);
    const y2OtherCosts = otherCosts * 1.03;

    const y2Ebitda = y2TotalRev - y2StaffCosts - y2PropertyCosts - y2OtherCosts;
    const y2Net = y2Ebitda - additional.depreciationAmortisation - corpTaxMonthly - costs.ownerDrawings;

    return {
        totalRevenue,
        totalNhsDispensingNetRevenue,
        totalNhsClinicalRevenueMonthly,
        totalPrivateOtcNetContribution,
        totalOperatingCosts,
        ebitda,
        ebit,
        taxableProfit,
        corpTaxMonthly,
        netProfitAfterDrawings,
        trueNetPosition,
        y2TotalRev,
        y2Ebitda,
        y2Net,
        staffCostPerItem: staffCosts / dispensing.monthlyItems,
        ebitdaMarginPercentage: totalRevenue > 0 ? (ebitda / totalRevenue) * 100 : 0,
        revenuePerItem: totalRevenue / dispensing.monthlyItems,
        operatingCostRatio: totalRevenue > 0 ? (totalOperatingCosts / totalRevenue) * 100 : 0,
        clinicalServicesRatio: totalRevenue > 0 ? (totalNhsClinicalRevenueMonthly / totalRevenue) * 100 : 0,
        privateRevenueRatio: totalRevenue > 0 ? (totalPrivateOtcNetContribution / totalRevenue) * 100 : 0,
        unpaidPfConsultationsCost: costOfUnpaidConsults,
        unremuneratedAdminCost: unremuneratedAdmin,
        pfBundlingMet: clinical.pfBundlingMet,
        pfCap: pfBandCap,
        unpaidConsultsCount: unpaidConsults,
        breakdownCosts: {
            staff: costs.employedPharmacistCost + locumCost, // Pharmacists and Locums ONLY
            techAct: costs.technicianCost + costs.dispensingAssistantCost + employerOnCosts, // Tech + ACT
            rentRates: propertyCosts,
            utilitiesIns: costs.utilities + costs.insurance,
            itWasteReg: costs.itSystems + costs.drugWaste + costs.regulatoryFees,
            other: totalOperatingCosts - staffCosts - propertyCosts - costs.utilities - costs.insurance - costs.itSystems - costs.drugWaste - costs.regulatoryFees
        },
        clinicalBreakdown: {
            pharmacyFirst: pfTotal,
            hypertensionBp: hypertensionBpTotal,
            contraception: contraceptionIncome,
            nms: nmsIncome,
            vaccines: vaccinationSmoothedMonthly,
            other: dmsIncome + smokingCessationIncome + ehcIncome + pqsChildLcsTotal + supervisedConsumptionLcs + needleExchangeIncome
        },
        grossProfit: totalRevenue - (gic - buyingMarginGic + totalPrivateCogs + otcNetOfVat * (1 - privateOtc.otcGrossMargin) + privateOtc.applianceRevenue * (1 - privateOtc.applianceMargin)),
        grossProfitMargin: totalRevenue > 0 ? ((totalRevenue - (gic - buyingMarginGic + totalPrivateCogs + otcNetOfVat * (1 - privateOtc.otcGrossMargin) + privateOtc.applianceRevenue * (1 - privateOtc.applianceMargin))) / totalRevenue) * 100 : 0
    };
}
