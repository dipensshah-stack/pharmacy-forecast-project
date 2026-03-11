export interface PharmacyProfile {
    pharmacyName: string;
    financialYear: string;
    monthsModelled: number;
}

export interface NHSDiseaseDispensing {
    monthlyItems: number;
    itemsPerRx: number;
    dispensingFee: number;
    containerAllowance: number;
    discountDeducted: number;
    grossIngredientCost: number;
    buyingMargin: number;
    priceConcession: number;
    qualifyingItemPercent: number;
    repeatDispensingItems: number;
    aurCount: number;
    expensivePrescriptionFee: number;

    // DT Payments
    fp10mdaPatients: number;
    avgInstalments: number;
    cdFee: number;
    methadoneItemFee: number;
    packagedDoseFees: number;
    specialsItems: number;
    specialsMargin: number;
    stomaCustomisationFees: number;
}

export interface NHSClinicalServices {
    pfConsultationsAvg: number;
    pfConsultationFee: number;
    pfBundlingMet: boolean;

    htEligiblePatients: number;
    abpmCompletions: number;
    contraceptionConsults: number;
    contraceptionFee: number;

    nmsNewConsults: number;
    nmsFollowUps: number;
    nmsFee: number;

    fluVaccinations: number;
    fluVaccinationFee: number;
    covidVaccinations: number;
    covidVaccinationFee: number;

    bpChecks: number;
    bpCheckFee: number;

    dmsCompletions: number;
    dmsFee: number;

    smokingCessationReferrals: number;
    smokingCessationFee: number;

    ehcConsultations: number;
    ehcFee: number;

    childhoodFluVaccinations: number;
    pqsAnnualPayment: number;
    locallyCommissionedServices: number;

    // DT / Services
    supervisedConsumptionIncome: number;
    needleExchangeIncome: number;
}

export interface PrivateAndOTC {
    privateConsultations: number;
    privateConsultationFee: number;
    travelVaccinations: number;
    travelVaccinationRevenue: number;
    weightManagementConsults: number;
    weightManagementRevenue: number;

    otcGrossRevenue: number;
    otcGrossMargin: number;

    applianceRevenue: number;
    applianceMargin: number;

    edConsultations: number;
    edRevenue: number;
    hairLossConsultations: number;
    hairLossRevenue: number;
    skincareConsultations: number;
    skincareRevenue: number;
    allergyTesting: number;
    allergyTestingRevenue: number;
    chickenpoxVaccinations: number;
    chickenpoxVaccinationRevenue: number;
    earInfectionTestTreat: number;
    earInfectionRevenue: number;
    strepA_UTI_TestTreat: number;
    strepA_UTI_Revenue: number;

    otherPrivateIncome: number;
}

export interface OperatingCosts {
    employedPharmacistCost: number;
    pharmacistHours: number;
    locumHoursWk: number;
    locumRate: number;
    technicianCost: number;
    dispensingAssistantCost: number;

    rent: number;
    businessRates: number;
    utilities: number;
    insurance: number;
    itSystems: number;
    drugWaste: number;
    regulatoryFees: number;
    marketing: number;
    bankCharges: number;
    training: number;
    delivery: number;
    accountancy: number;
    stockFinancing: number;
    maintenance: number;
    clinicalConsumables: number;
    otherOverheads: number;

    ownerDrawings: number;
}

export interface MacroAssumptions {
    cpcfUplift: number;
    genericInflation: number;
    scriptGrowth: number;
    workforceInflation: number;
    rentInflation: number;
    pfRejectionRate: number;
    fundingGapClosure: number;
    unremuneratedAdminHours: number;
    pharmacistClinicalHoursPerc: number;
}

export interface Taxation {
    businessStructure: number; // 1 = Ltd Co, 2 = Sole Trader
    corpTaxRate: number;
    vatRegistrationThreshold: number;
    otcVatStandardRatedSales: number;
    inputVatRecoveryRate: number;
}

export interface AdditionalIncomeExpenses {
    nhsEstablishmentPayment: number;
    unreimbursedMDS: number;
    depreciationAmortisation: number;
    interestIncome: number;
    cqcInspectionFees: number;
    goodwillLoanRepayment: number;
}

export interface PrivateServicesCOGS_Assumptions {
    travelVaccinationCogs: number; // e.g. 0.65
    weightManagementCogs: number; // e.g. 0.75
    chickenpoxCogs: number; // e.g. 0.60
    edCogs: number; // e.g. 0.50
    hairLossCogs: number; // e.g. 0.40
    skincareCogs: number; // e.g. 0.40
    allergyCogs: number; // e.g. 0.60
    earInfectionCogs: number; // e.g. 0.50
    strepUCogs: number; // e.g. 0.50
    privateConsultCogs: number; // e.g. 0.10
    otherPrivateCogs: number; // e.g. 0.30
}

export interface AppState {
    profile: PharmacyProfile;
    dispensing: NHSDiseaseDispensing;
    clinical: NHSClinicalServices;
    privateOtc: PrivateAndOTC;
    costs: OperatingCosts;
    assumptions: MacroAssumptions;
    taxation: Taxation;
    additional: AdditionalIncomeExpenses;
    privateCogs: PrivateServicesCOGS_Assumptions;
    employerOnCostsApplies: boolean;
    employerOnCostsMultiplier: number; // e.g. 1.168
}

export const INITIAL_STATE: AppState = {
    profile: {
        pharmacyName: 'My Pharmacy',
        financialYear: '2026/27',
        monthsModelled: 12,
    },
    dispensing: {
        monthlyItems: 6500,
        itemsPerRx: 1.3,
        dispensingFee: 1.46,
        containerAllowance: 0.09,
        discountDeducted: 0.90,
        grossIngredientCost: 6.50,
        buyingMargin: 0.055,
        priceConcession: 350,
        qualifyingItemPercent: 0.85,
        repeatDispensingItems: 800,
        aurCount: 5,
        expensivePrescriptionFee: 150,

        fp10mdaPatients: 25,
        avgInstalments: 26,
        cdFee: 0.32,
        methadoneItemFee: 2.50,
        packagedDoseFees: 5,
        specialsItems: 8,
        specialsMargin: 8,
        stomaCustomisationFees: 0,
    },
    clinical: {
        pfConsultationsAvg: 35,
        pfConsultationFee: 17,
        pfBundlingMet: true,

        htEligiblePatients: 20,
        abpmCompletions: 8,
        contraceptionConsults: 15,
        contraceptionFee: 25,

        nmsNewConsults: 30,
        nmsFollowUps: 22,
        nmsFee: 14,

        fluVaccinations: 350,
        fluVaccinationFee: 12.73,
        covidVaccinations: 80,
        covidVaccinationFee: 12.73,

        bpChecks: 25,
        bpCheckFee: 10,

        dmsCompletions: 8,
        dmsFee: 35,

        smokingCessationReferrals: 5,
        smokingCessationFee: 20,

        ehcConsultations: 10,
        ehcFee: 20,

        childhoodFluVaccinations: 120,
        pqsAnnualPayment: 2800,
        locallyCommissionedServices: 500,

        supervisedConsumptionIncome: 1625, // from (135) Avg per patient = 65
        needleExchangeIncome: 150, // from (136)
    },
    privateOtc: {
        privateConsultations: 20,
        privateConsultationFee: 45,
        travelVaccinations: 15,
        travelVaccinationRevenue: 55,
        weightManagementConsults: 10,
        weightManagementRevenue: 120,

        otcGrossRevenue: 4500,
        otcGrossMargin: 0.25,

        applianceRevenue: 800,
        applianceMargin: 0.15,

        edConsultations: 8,
        edRevenue: 45,
        hairLossConsultations: 5,
        hairLossRevenue: 35,
        skincareConsultations: 4,
        skincareRevenue: 40,
        allergyTesting: 3,
        allergyTestingRevenue: 65,
        chickenpoxVaccinations: 4,
        chickenpoxVaccinationRevenue: 70,
        earInfectionTestTreat: 6,
        earInfectionRevenue: 30,
        strepA_UTI_TestTreat: 8,
        strepA_UTI_Revenue: 25,

        otherPrivateIncome: 200,
    },
    costs: {
        employedPharmacistCost: 6500,
        pharmacistHours: 40,
        locumHoursWk: 50,
        locumRate: 28,
        technicianCost: 2400,
        dispensingAssistantCost: 2800,

        rent: 3500,
        businessRates: 900,
        utilities: 450,
        insurance: 350,
        itSystems: 350,
        drugWaste: 300,
        regulatoryFees: 120,
        marketing: 150,
        bankCharges: 200,
        training: 200,
        delivery: 300,
        accountancy: 250,
        stockFinancing: 200,
        maintenance: 150,
        clinicalConsumables: 100,
        otherOverheads: 300,

        ownerDrawings: 4000,
    },
    assumptions: {
        cpcfUplift: 0.04,
        genericInflation: 0.08,
        scriptGrowth: 0.02,
        workforceInflation: 0.05,
        rentInflation: 0.03,
        pfRejectionRate: 0.15,
        fundingGapClosure: 0.25,
        unremuneratedAdminHours: 8,
        pharmacistClinicalHoursPerc: 0.40,
    },
    taxation: {
        businessStructure: 1,
        corpTaxRate: 0.19,
        vatRegistrationThreshold: 90000,
        otcVatStandardRatedSales: 0.70,
        inputVatRecoveryRate: 0.05,
    },
    additional: {
        nhsEstablishmentPayment: 2083,
        unreimbursedMDS: 250,
        depreciationAmortisation: 400,
        interestIncome: 50,
        cqcInspectionFees: 35,
        goodwillLoanRepayment: 0,
    },
    privateCogs: {
        // These represent the complementary percentages found in the spreadsheet:
        // Travel Vaccination COGS: 1 - 0.35 (where 0.35 is margin) => 0.65
        travelVaccinationCogs: 0.65,
        weightManagementCogs: 0.75,
        chickenpoxCogs: 0.60,
        edCogs: 0.50,
        hairLossCogs: 0.40,
        skincareCogs: 0.40,
        allergyCogs: 0.60,
        earInfectionCogs: 0.50,
        strepUCogs: 0.50,
        privateConsultCogs: 0.10,
        otherPrivateCogs: 0.30,
    },
    employerOnCostsApplies: false, // Inputs cell B158
    employerOnCostsMultiplier: 1.168, // NI + Pension = 0.138 + 0.03 = 0.168
};
