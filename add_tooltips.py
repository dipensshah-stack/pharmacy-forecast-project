import os
import re

tooltips = {
    "CPCF Funding Uplift Assumption (% pa)": "Annual change in core NHS funding.",
    "Generic Drug Cost Inflation (% pa)": "Expected average inflation in purchasing generic medicines.",
    "Script Volume Growth (% pa)": "Expected annual percentage change in prescription volume.",
    "Workforce Cost Inflation (% pa)": "Expected annual growth in staff wages (e.g., National Minimum Wage increase).",
    "Rent & Property Cost Inflation (% pa)": "Expected annual percentage increase for business rates, rent, etc.",
    "% of Reimbursable PF Consultations Rejected/Unpaid": "Percentage of Pharmacy First claims that the NHS rejects or refuses to pay.",
    "£2bn Funding Gap — % Closed by Negotiation": "Percentage of the estimated £2bn shortage that is recovered via new contracts.",
    "Unremunerated Admin Hours per Week": "Number of hours per week spent by pharmacists on unpaid administrative work.",
    "Pharmacist Hours in Clinical Services (%)": "Percentage of the pharmacist's total time spent delivering clinical services rather than dispensing.",
    "Corporation Tax Rate (%)": "The active UK corporation tax rate applicable to this business size (e.g. 19% or 25%).",
    "VAT Registration Threshold": "The current HMRC rolling 12-month turnover threshold above which VAT registration is required.",
    "Estimated OTC VAT Standard-Rated Sales (%)": "Proportion of OTC/retail sales that are subject to 20% standard VAT.",
    "Estimated Input VAT Recovery Rate (%)": "The estimated proportion of VAT paid on purchases that can be reclaimed.",

    # Clinical
    "Pharmacy First Consultation Fee": "The fixed NHS fee paid per Pharmacy First consultation.",
    "Hypertension Case-Finding eligible patients/month": "Average number of eligible patients identified per month for the Hypertension service.",
    "ABPM completions per month": "Average number of 24-hour ambulatory blood pressure monitoring (ABPM) setups completed monthly.",
    "BP Checks (non-ABPM) per month": "Average number of standard clinic blood pressure checks performed per month.",
    "Contraception consultations per month": "Average number of oral contraception service consultations completed monthly.",
    "NMS — new consultations per month": "Average number of New Medicine Service (NMS) initial consultations per month.",
    "NMS — follow-up completions per month": "Average number of completed NMS interventions (follow-ups/check-ins) per month.",
    "Flu vaccinations — peak seasonal month": "Number of flu vaccines administered during the busiest winter month.",
    "COVID-19 vaccinations per campaign month": "Average number of COVID-19 jabs administered per month during active campaigns.",
    "Childhood Flu vaccinations per season": "Total number of nasal flu vaccines administered to children across the season.",
    "DMS completions per month": "Average number of Discharge Medicines Service (DMS) referrals completed monthly.",
    "Smoking Cessation referrals per month": "Average number of advanced smoking cessation referrals actioned monthly.",
    "EHC consultations per month": "Average number of emergency hormonal contraception (EHC) consultations per month.",
    "PQS Annual Payment": "Total expected annual payment from the Pharmacy Quality Scheme (PQS).",
    "Locally Commissioned Services — monthly": "Average monthly income from local services (e.g. supervised consumption, minor ailments).",

    # Costs
    "Employed Pharmacist — monthly all-in cost": "Total monthly cost (salary, NI, pension) for directly employed pharmacists.",
    "Pharmacist contracted hours per week": "Total combined weekly hours worked by employed pharmacists.",
    "Locum hours used per week": "Average number of hours covered by locum pharmacists each week.",
    "Locum hourly rate": "Average hourly rate paid to locum pharmacists.",
    "Pharmacy Technician — monthly all-in cost": "Total monthly cost for employed pharmacy technicians.",
    "Dispensing Assistants / ACTs — monthly cost": "Total monthly cost for dispensing assistants and accuracy checking technicians.",
    "Rent / Lease (monthly)": "Monthly rent and leasehold charges for the premises.",
    "Business Rates (monthly)": "Monthly local authority business rates payable.",
    "Utilities (monthly)": "Monthly costs for gas, electricity, and water.",
    "Insurance (monthly)": "Monthly cost for professional indemnity, public liability, and premises insurance.",
    "IT Systems, PMR & SecurMed/FMD": "Monthly subscriptions for the Patient Medication Record (PMR) system and FMD compliance.",
    "Drug Waste & Write-offs": "Estimated monthly value of out-of-date or damaged stock that must be written off.",
    "Regulatory & Professional Fees": "Monthly accrual for GPhC registration fees, NPA/RPS memberships, etc.",
    "Marketing & Other": "Monthly budget for advertising, website hosting, and promotional materials.",
    "Bank Charges & Interest": "Monthly bank account fees, card machine charges, and loan interest.",
    "Training & CPD": "Monthly budget for staff training, first aid courses, and continuing professional development.",
    "Delivery / Transport": "Monthly costs for delivery vehicles, fuel, or third-party courier services.",
    "Accountancy & Legal": "Monthly accrual for accountant fees, payroll processing, and legal retainers.",
    "Stock Financing / Working Capital": "Estimated monthly cost of financing inventory (e.g., overdraft interest for drug purchasing).",
    "Maintenance & Repairs": "Average monthly expenditure on fixing equipment, shop fitting, and general maintenance.",
    "Clinical Consumables": "Monthly cost of gloves, wipes, sharps bins, and other clinical supplies.",
    "Other Overheads": "Any other miscellaneous monthly costs not covered elsewhere.",

    # Dispensing
    "Average Items per Prescription": "Average number of individual items written on a single prescription form.",
    "Dispensing Fee per Item": "The standard NHS fee paid for dispensing a prescribed item.",
    "Container Allowance per Item": "The NHS allowance paid per item to cover the cost of bottles, boxes, etc.",
    "Avg Discount Deducted per Item": "The average NHS clawback (discount deduction) applied per item.",
    "Avg Gross Ingredient Cost per Item": "The average list price of the medicines dispensed per item.",
    "Monthly Price Concession Top-up Income": "Average monthly retrospective top-up payment for items dispensed at a loss.",
    "Repeat Dispensing Monthly Items": "Average number of items dispensed via electronic Repeat Dispensing (eRD) each month.",
    "Appliance Use Reviews (AURs) per month": "Average number of AURs completed for patients with stoma or continence appliances.",
    "Expensive Prescription Fee income (monthly)": "Average monthly income from NHS fees for processing exceptionally high-cost items.",
    "FP10MDA instalment patients per month": "Average number of substance misuse patients receiving supervised or daily dispensed meds.",
    "Avg instalments (pick-ups) per patient/month": "Average number of times an FP10MDA patient visits the pharmacy per month.",
    "CD Fee per instalment": "The NHS fee paid for dispensing Schedule 2 & 3 Controlled Drugs.",
    "Methadone Item Level Fee per FP10MDA": "The specific NHS fee paid per item for methadone oral liquid.",
    "Avg packaged dose fees per patient/month": "Average monthly NHS fees earned for preparing daily packaged doses.",
    "Specials (SP) items dispensed per month": "Average number of unlicensed 'Specials' items dispensed monthly.",
    "Avg SP margin per item": "Average profit margin earned on dispensing unlicensed 'Specials'.",

    # Private
    "Private consultations per month": "Average number of private (non-NHS) GP or clinical consultations monthly.",
    "Avg private consultation fee": "Average fee charged to the patient for a private clinical consultation.",
    "Travel vaccinations per month": "Average number of travel clinic vaccinations administered per month.",
    "Avg travel vaccine revenue per admin": "Average gross revenue generated per travel vaccination administered.",
    "Weight management consultations/month": "Average number of private weight loss service consultations monthly.",
    "Avg weight management revenue per consult": "Average gross revenue per weight management consultation including medication.",
    "Erectile Dysfunction consultations/month": "Average number of private ED service consultations per month.",
    "Avg ED consultation revenue": "Average gross revenue per private ED supply.",
    "Hair Loss consultations/month": "Average number of private hair loss service consultations per month.",
    "Avg Hair Loss revenue per consult": "Average gross revenue per private hair loss supply.",
    "Skincare / Acne consultations/month": "Average number of private skincare consultations per month.",
    "Avg Skincare revenue per consult": "Average gross revenue per private skincare treatment supply.",
    "Allergy Testing & Treatment per month": "Average number of private allergy testing consultations per month.",
    "Avg Allergy revenue per consult": "Average gross revenue per private allergy test/treatment.",
    "Private Chickenpox Vaccinations/month": "Average number of private chickenpox vaccines administered monthly.",
    "Avg Chickenpox vaccine revenue": "Average gross revenue per private chickenpox vaccination.",
    "Ear Infection Test 'n' Treat per month": "Average number of private ear infection consultations (TympaHealth, etc) monthly.",
    "Avg Ear Infection revenue per consult": "Average gross revenue per private ear infection consultation/treatment.",
    "Strep A / UTI Test 'n' Treat per month": "Average number of private Strep A throat swabs or UTI test 'n' treat consults monthly.",
    "Avg Strep A / UTI revenue per consult": "Average gross revenue per private Strep A/UTI test and treatment.",
    "OTC retail sales — monthly gross revenue": "Average monthly over-the-counter gross retail sales.",
    "OTC gross margin": "Average profit margin on over-the-counter retail sales (e.g. 0.35 for 35%).",
    "Dispensing Appliances monthly revenue": "Average monthly revenue from privately dispensed mobility/living aids.",
    "Appliance gross margin": "Average profit margin on privately dispensed appliances."
}

files = [
    "AssumptionsView.tsx",
    "ClinicalView.tsx",
    "CostsView.tsx",
    "DispensingView.tsx",
    "PrivateView.tsx"
]

base_dir = "/Users/dipenshah/Desktop/PPLS Pharmacy Forecast/pharmacy-forecast-app/src/components/views/"

for f in files:
    path = os.path.join(base_dir, f)
    with open(path, 'r') as file:
        content = file.read()
    
    # We will search for <InputRow ... label="XXX" ... /> and insert tooltip="YYY"
    # Wait, some are multi-line:
    # <InputRow
    #     label="XXX"
    #     ...
    # />
    
    def replacer(match):
        full_match = match.group(0)
        label = match.group(1)
        if 'tooltip="' in full_match:
            return full_match # already has tooltip
        if label in tooltips:
            tt = tooltips[label]
            # insert before the closing '/>'
            if '/>' in full_match:
                # Add tooltip right before />
                parts = full_match.rsplit('/>', 1)
                return f'{parts[0]}    tooltip="{tt}"\n                    />{parts[1]}'
        return full_match

    # Use regex to find <InputRow ... label="XXX" ... />
    # Since regex parsing HTML is tricky, we can do a simpler match
    # find all labels
    
    import re
    # We find all things starting with <InputRow and ending with />
    # non-greedy match
    new_content = re.sub(r'<InputRow[^>]*label="([^"]+)"[^>]*/>', replacer, content)
    
    with open(path, 'w') as file:
        file.write(new_content)
    print(f"Updated {f}")
