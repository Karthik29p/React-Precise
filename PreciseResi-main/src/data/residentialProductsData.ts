export interface TierCriteria {
  defaults: string
  ccjs: string
  mortgageArrears: string
  unsecuredLabel: string
  unsecuredValue: string
  dmpsLabel: string
  dmpsValue: string
}

export const tierCriteria: Record<number, TierCriteria> = {
  1: {
    defaults: '0 in 24 months',
    ccjs: '0 in 24 months',
    mortgageArrears: '0 in 12 months,\n1 in 36 months (worst status)',
    unsecuredLabel: 'Unsecured arrears',
    unsecuredValue: 'Not counted but may affect credit score',
    dmpsLabel: 'DMPs',
    dmpsValue: 'If satisfied more than 36 months ago, can be considered up to 95% LTV. If in an active or satisfied DMP less than 36 months ago, can be considered up to 85% LTV. DMPs must have been active for a minimum of 12 months. No minimum period of activity for satisfied DMPs. Debt Arrangement Schemes (DAS) accepted and treated in the same way as a Debt Management Plan (DMP)',
  },
  2: {
    defaults: '0 in 36 months',
    ccjs: '0 in 36 months',
    mortgageArrears: '0 in 24 months,\n1 in 48 months (worst status)',
    unsecuredLabel: 'Unsecured arrears',
    unsecuredValue: 'Maximum 2 in 24 months',
    dmpsLabel: 'DMPs',
    dmpsValue: 'If satisfied more than 36 months ago, can be considered up to 85% LTV. Active DMPs not accepted. DMPs must have been settled for a minimum of 24 months.',
  },
  3: {
    defaults: '1 in 36 months (max £500)',
    ccjs: '1 in 36 months (max £500)',
    mortgageArrears: '0 in 24 months,\n2 in 48 months (worst status)',
    unsecuredLabel: 'Unsecured arrears',
    unsecuredValue: 'Maximum 3 in 24 months',
    dmpsLabel: 'DMPs',
    dmpsValue: 'If satisfied more than 24 months ago, can be considered up to 75% LTV. Active DMPs can be considered up to 70% LTV with minimum 12 months activity.',
  },
  4: {
    defaults: '2 in 36 months (max £1,000)',
    ccjs: '2 in 36 months (max £1,000)',
    mortgageArrears: '1 in 24 months,\n3 in 48 months (worst status)',
    unsecuredLabel: 'Unsecured arrears',
    unsecuredValue: 'Maximum 4 in 24 months',
    dmpsLabel: 'DMPs',
    dmpsValue: 'If satisfied more than 12 months ago, can be considered up to 70% LTV. Active DMPs can be considered up to 65% LTV.',
  },
  5: {
    defaults: '3 in 36 months (max £2,000)',
    ccjs: '3 in 36 months (max £2,000)',
    mortgageArrears: '2 in 24 months,\n4 in 48 months (worst status)',
    unsecuredLabel: 'Unsecured arrears',
    unsecuredValue: 'Maximum 6 in 24 months',
    dmpsLabel: 'DMPs',
    dmpsValue: 'Active or satisfied DMPs accepted up to 65% LTV. No minimum period of settlement required.',
  },
}

// Key Criteria data per tier
export interface TierKeyCriteria {
  loanAmounts: {
    minLoanSize: string
    capitalRepaymentLines: string[]
    interestOnly: string
    partAndPartLines: string[]
    remortgageDebtConsolidation: string
    studioFlats: string
    newBuild: string
    interestOnlyNote: string
  }
  repaymentMethods: {
    capitalRepaymentMax: string
    interestOnlyMax: string
    partAndPartMax: string
    partAndPartNote: string
    vehicles: string[]
    vehicleNote: string
  }
  applicant: {
    minAge: string
    maxAge: string
    maxApplicants: string
    minIncome: string
  }
  term: {
    min: string
    max: string
  }
}

export const tierKeyCriteria: Record<number, TierKeyCriteria> = {
  1: {
    loanAmounts: {
      minLoanSize: '£25,001 (unless otherwise specified)',
      capitalRepaymentLines: [
        '£5m up to <strong>85%</strong> LTV (unless otherwise specified)',
        '£3m up to <strong>90%</strong> LTV',
        '£2m up to <strong>95%</strong> LTV',
      ],
      interestOnly: '£1m up to <strong>65%</strong> LTV',
      partAndPartLines: [
        '£1m up to <strong>70%</strong> LTV',
        '£750K up to <strong>75%</strong> LTV',
      ],
      remortgageDebtConsolidation: '90% LTV',
      studioFlats: '70% LTV',
      newBuild: '90% LTV',
      interestOnlyNote: 'Interest only element cannot exceed 50% LTV',
    },
    repaymentMethods: {
      capitalRepaymentMax: 'Max up to 95% LTV',
      interestOnlyMax: 'Max 65% LTV',
      partAndPartMax: 'Max 75% LTV, interest only',
      partAndPartNote: 'element cannot exceed 50% LTV',
      vehicles: [
        'Sale of the mortgaged property',
        'Sale of an additional property',
        'Savings or investments',
        'Pension',
      ],
      vehicleNote: 'The value of the repayment vehicle at application must cover the interest only loan amount (inclusive of fees) at mortgage term end.',
    },
    applicant: {
      minAge: '21 years',
      maxAge: '75 where proof of retirement is supplied',
      maxApplicants: '2',
      minIncome: '£15,000 (primary applicant)',
    },
    term: {
      min: '5 years',
      max: '40 years',
    },
  },
  2: {
    loanAmounts: {
      minLoanSize: '£25,001 (unless otherwise specified)',
      capitalRepaymentLines: [
        '£5m up to <strong>80%</strong> LTV (unless otherwise specified)',
        '£3m up to <strong>85%</strong> LTV',
        '£2m up to <strong>90%</strong> LTV',
      ],
      interestOnly: '£750K up to <strong>60%</strong> LTV',
      partAndPartLines: [
        '£750K up to <strong>65%</strong> LTV',
        '£500K up to <strong>70%</strong> LTV',
      ],
      remortgageDebtConsolidation: '85% LTV',
      studioFlats: '65% LTV',
      newBuild: '85% LTV',
      interestOnlyNote: 'Interest only element cannot exceed 50% LTV',
    },
    repaymentMethods: {
      capitalRepaymentMax: 'Max up to 90% LTV',
      interestOnlyMax: 'Max 60% LTV',
      partAndPartMax: 'Max 70% LTV, interest only',
      partAndPartNote: 'element cannot exceed 50% LTV',
      vehicles: [
        'Sale of the mortgaged property',
        'Sale of an additional property',
        'Savings or investments',
        'Pension',
      ],
      vehicleNote: 'The value of the repayment vehicle at application must cover the interest only loan amount (inclusive of fees) at mortgage term end.',
    },
    applicant: {
      minAge: '21 years',
      maxAge: '75 where proof of retirement is supplied',
      maxApplicants: '2',
      minIncome: '£20,000 (primary applicant)',
    },
    term: {
      min: '5 years',
      max: '35 years',
    },
  },
  3: {
    loanAmounts: {
      minLoanSize: '£25,001 (unless otherwise specified)',
      capitalRepaymentLines: [
        '£1m up to <strong>75%</strong> LTV (unless otherwise specified)',
        '£750K up to <strong>80%</strong> LTV',
        '£500K up to <strong>85%</strong> LTV',
      ],
      interestOnly: '£500K up to <strong>55%</strong> LTV',
      partAndPartLines: [
        '£500K up to <strong>60%</strong> LTV',
        '£350K up to <strong>65%</strong> LTV',
      ],
      remortgageDebtConsolidation: '80% LTV',
      studioFlats: '60% LTV',
      newBuild: '80% LTV',
      interestOnlyNote: 'Interest only element cannot exceed 45% LTV',
    },
    repaymentMethods: {
      capitalRepaymentMax: 'Max up to 85% LTV',
      interestOnlyMax: 'Max 55% LTV',
      partAndPartMax: 'Max 65% LTV, interest only',
      partAndPartNote: 'element cannot exceed 45% LTV',
      vehicles: [
        'Sale of the mortgaged property',
        'Sale of an additional property',
        'Savings or investments',
        'Pension',
      ],
      vehicleNote: 'The value of the repayment vehicle at application must cover the interest only loan amount (inclusive of fees) at mortgage term end.',
    },
    applicant: {
      minAge: '21 years',
      maxAge: '70 where proof of retirement is supplied',
      maxApplicants: '2',
      minIncome: '£20,000 (primary applicant)',
    },
    term: {
      min: '5 years',
      max: '35 years',
    },
  },
  4: {
    loanAmounts: {
      minLoanSize: '£25,001 (unless otherwise specified)',
      capitalRepaymentLines: [
        '£500K up to <strong>70%</strong> LTV (unless otherwise specified)',
        '£350K up to <strong>75%</strong> LTV',
        '£250K up to <strong>80%</strong> LTV',
      ],
      interestOnly: '£350K up to <strong>50%</strong> LTV',
      partAndPartLines: [
        '£350K up to <strong>55%</strong> LTV',
        '£250K up to <strong>60%</strong> LTV',
      ],
      remortgageDebtConsolidation: '75% LTV',
      studioFlats: '55% LTV',
      newBuild: '75% LTV',
      interestOnlyNote: 'Interest only element cannot exceed 40% LTV',
    },
    repaymentMethods: {
      capitalRepaymentMax: 'Max up to 80% LTV',
      interestOnlyMax: 'Max 50% LTV',
      partAndPartMax: 'Max 60% LTV, interest only',
      partAndPartNote: 'element cannot exceed 40% LTV',
      vehicles: [
        'Sale of the mortgaged property',
        'Sale of an additional property',
        'Savings or investments',
      ],
      vehicleNote: 'The value of the repayment vehicle at application must cover the interest only loan amount (inclusive of fees) at mortgage term end.',
    },
    applicant: {
      minAge: '21 years',
      maxAge: '70 where proof of retirement is supplied',
      maxApplicants: '2',
      minIncome: '£25,000 (primary applicant)',
    },
    term: {
      min: '5 years',
      max: '30 years',
    },
  },
  5: {
    loanAmounts: {
      minLoanSize: '£25,001 (unless otherwise specified)',
      capitalRepaymentLines: [
        '£350K up to <strong>65%</strong> LTV (unless otherwise specified)',
        '£250K up to <strong>70%</strong> LTV',
        '£150K up to <strong>75%</strong> LTV',
      ],
      interestOnly: '£250K up to <strong>45%</strong> LTV',
      partAndPartLines: [
        '£250K up to <strong>50%</strong> LTV',
        '£150K up to <strong>55%</strong> LTV',
      ],
      remortgageDebtConsolidation: '65% LTV',
      studioFlats: '50% LTV',
      newBuild: '65% LTV',
      interestOnlyNote: 'Interest only element cannot exceed 35% LTV',
    },
    repaymentMethods: {
      capitalRepaymentMax: 'Max up to 75% LTV',
      interestOnlyMax: 'Max 45% LTV',
      partAndPartMax: 'Max 55% LTV, interest only',
      partAndPartNote: 'element cannot exceed 35% LTV',
      vehicles: [
        'Sale of the mortgaged property',
        'Sale of an additional property',
        'Savings or investments',
      ],
      vehicleNote: 'The value of the repayment vehicle at application must cover the interest only loan amount (inclusive of fees) at mortgage term end.',
    },
    applicant: {
      minAge: '21 years',
      maxAge: '65 where proof of retirement is supplied',
      maxApplicants: '2',
      minIncome: '£25,000 (primary applicant)',
    },
    term: {
      min: '5 years',
      max: '30 years',
    },
  },
}

export interface ProductRow {
  code: string
  type: string
  maxLTV: string
  minLoan: string
  maxLoan: string
  rate: number
  reversion: string
  productFee: string
  ercs: string
  tier: number
}

export const allProducts: ProductRow[] = [
  // Tier 1
  { code: 'CCB64', type: '1 year fixed', maxLTV: '55.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.48, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '3%', tier: 1 },
  { code: 'CCB67', type: '1 year fixed', maxLTV: '65.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.52, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '3%', tier: 1 },
  { code: 'CCB70', type: '1 year fixed', maxLTV: '75.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.60, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '3%', tier: 1 },
  { code: 'CCB73', type: '1 year fixed', maxLTV: '80.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.72, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '3%', tier: 1 },
  { code: 'CCB76', type: '2 year fixed', maxLTV: '55.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.55, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '4%,3%', tier: 1 },
  { code: 'CCB79', type: '2 year fixed', maxLTV: '65.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.62, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '4%,3%', tier: 1 },
  { code: 'CCB82', type: '2 year fixed', maxLTV: '75.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.70, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '4%,3%', tier: 1 },
  { code: 'CCB85', type: '5 year fixed', maxLTV: '55.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.85, reversion: 'BBR + 3.00%', productFee: '1.00%', ercs: '5%,4%,3%,2%,1%', tier: 1 },

  // Tier 2
  { code: 'CX101', type: '3 year fixed', maxLTV: '60.00%', minLoan: '£250,001.00', maxLoan: '£2,500,000.00', rate: 2.10, reversion: 'BBR + 3.25%', productFee: '1.20%', ercs: '4%,4%,3%,3%,2%', tier: 2 },
  { code: 'CBU45', type: '3 year fixed', maxLTV: '50.00%', minLoan: '£25,001.00', maxLoan: 'No Limit', rate: 2.33, reversion: 'BBR + 1.10%', productFee: '1.20%', ercs: '1%', tier: 2 },
  { code: 'CX104', type: '2 year fixed', maxLTV: '65.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 3.85, reversion: 'BBR + 3.25%', productFee: '1.20%', ercs: '3%,2%', tier: 2 },
  { code: 'CX107', type: '2 year fixed', maxLTV: '75.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 3.95, reversion: 'BBR + 3.25%', productFee: '1.20%', ercs: '3%,2%', tier: 2 },
  { code: 'CX110', type: '5 year fixed', maxLTV: '60.00%', minLoan: '£25,001.00', maxLoan: '£5,000,000.00', rate: 4.15, reversion: 'BBR + 3.25%', productFee: '1.20%', ercs: '5%,4%,3%,2%,1%', tier: 2 },

  // Tier 3
  { code: 'CTD30', type: '2 year fixed', maxLTV: '70.00%', minLoan: '£25,001.00', maxLoan: '£1,000,000.00', rate: 5.20, reversion: 'BBR + 3.50%', productFee: '1.50%', ercs: '3%,2%', tier: 3 },
  { code: 'CTD33', type: '2 year fixed', maxLTV: '80.00%', minLoan: '£25,001.00', maxLoan: '£750,000.00', rate: 5.45, reversion: 'BBR + 3.50%', productFee: '1.50%', ercs: '3%,2%', tier: 3 },
  { code: 'CTD36', type: '3 year fixed', maxLTV: '70.00%', minLoan: '£25,001.00', maxLoan: '£1,000,000.00', rate: 5.50, reversion: 'BBR + 3.50%', productFee: '1.50%', ercs: '4%,3%,2%', tier: 3 },
  { code: 'CTD39', type: '5 year fixed', maxLTV: '65.00%', minLoan: '£25,001.00', maxLoan: '£1,000,000.00', rate: 5.75, reversion: 'BBR + 3.50%', productFee: '1.50%', ercs: '5%,4%,3%,2%,1%', tier: 3 },

  // Tier 4
  { code: 'CTE50', type: '2 year fixed', maxLTV: '65.00%', minLoan: '£25,001.00', maxLoan: '£500,000.00', rate: 5.85, reversion: 'BBR + 3.75%', productFee: '2.00%', ercs: '3%,2%', tier: 4 },
  { code: 'CTE53', type: '2 year fixed', maxLTV: '75.00%', minLoan: '£25,001.00', maxLoan: '£500,000.00', rate: 6.10, reversion: 'BBR + 3.75%', productFee: '2.00%', ercs: '3%,2%', tier: 4 },
  { code: 'CTE56', type: '3 year fixed', maxLTV: '65.00%', minLoan: '£25,001.00', maxLoan: '£500,000.00', rate: 6.25, reversion: 'BBR + 3.75%', productFee: '2.00%', ercs: '4%,3%,2%', tier: 4 },

  // Tier 5
  { code: 'CTF70', type: '2 year fixed', maxLTV: '60.00%', minLoan: '£25,001.00', maxLoan: '£350,000.00', rate: 6.50, reversion: 'BBR + 4.00%', productFee: '2.50%', ercs: '3%,2%', tier: 5 },
  { code: 'CTF73', type: '2 year fixed', maxLTV: '70.00%', minLoan: '£25,001.00', maxLoan: '£350,000.00', rate: 6.75, reversion: 'BBR + 4.00%', productFee: '2.50%', ercs: '3%,2%', tier: 5 },
  { code: 'CTF76', type: '3 year fixed', maxLTV: '60.00%', minLoan: '£25,001.00', maxLoan: '£350,000.00', rate: 6.95, reversion: 'BBR + 4.00%', productFee: '2.50%', ercs: '4%,3%,2%', tier: 5 },
]
