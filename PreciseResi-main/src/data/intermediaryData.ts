export const productOptions = [
  'Bridging',
  'Residential',
  'Help to buy',
  'Right to buy',
  'Product transfers',
]

// URL slug mappings for tab-based routing
export const tabToSlug: Record<string, string> = {
  'Bridging': 'bridging',
  'Residential': 'residential',
  'Help to buy': 'help-to-buy',
  'Right to buy': 'right-to-buy',
  'Product transfers': 'product-transfers',
}

export const slugToTab: Record<string, string> = {
  'bridging': 'Bridging',
  'residential': 'Residential',
  'help-to-buy': 'Help to buy',
  'right-to-buy': 'Right to buy',
  'product-transfers': 'Product transfers',
}

export const speedsData: Record<
  string,
  { speeds: { days: string; desc: string }[]; disclaimer: string }
> = {
  Bridging: {
    speeds: [
      { days: '2 working days *', desc: 'for bridging applications submitted' },
      { days: '2 working days *', desc: 'for additional correspondence and documents' },
      { days: '5 working days *', desc: 'estimated time for valuation receipt' },
    ],
    disclaimer: 'Correct as at 7 June 2023 and subject to change.',
  },
  Residential: {
    speeds: [
      { days: '3 working days *', desc: 'for initial applications submitted' },
      { days: '3 working days *', desc: 'for additional correspondence and documents' },
      { days: '7 working days *', desc: 'estimated time for valuation receipt' },
    ],
    disclaimer: 'Correct as at 7 June 2023 and subject to change.',
  },
  'Help to buy': {
    speeds: [
      { days: '4 working days *', desc: 'for Help to Buy applications submitted' },
      { days: '3 working days *', desc: 'for additional correspondence and documents' },
      { days: '8 working days *', desc: 'estimated time for valuation receipt' },
    ],
    disclaimer: 'Correct as at 7 June 2023 and subject to change.',
  },
  'Right to buy': {
    speeds: [
      { days: '4 working days *', desc: 'for Right to Buy applications submitted' },
      { days: '4 working days *', desc: 'for additional correspondence and documents' },
      { days: '8 working days *', desc: 'estimated time for valuation receipt' },
    ],
    disclaimer: 'Correct as at 7 June 2023 and subject to change.',
  },
  'Product transfers': {
    speeds: [
      { days: '1 working day *', desc: 'for product transfer applications submitted' },
      { days: '2 working days *', desc: 'for additional correspondence and documents' },
      { days: '5 working days *', desc: 'estimated time for completion' },
    ],
    disclaimer: 'Correct as at 7 June 2023 and subject to change.',
  },
}

export const cardsData: Record<string, { title: string; items: string[] }[]> = {
  Bridging: [
    {
      title: 'Standard bridging',
      items: ['New Improved platform', "What's new ?", 'Loans from £25,000 to £1m available'],
    },
    {
      title: 'Light refurbishment',
      items: [
        'Rates from 5.39%',
        'Up to 85% LTV',
        'CCJs, defaults and mortgage and secured loan arrears accepted',
        'Loans from £25,000 to £1m available',
      ],
    },
    {
      title: 'Heavy refurbishment',
      items: [
        'Rates from 5.39%',
        'Up to 85% LTV',
        'CCJs, defaults and mortgage and secured loan arrears accepted',
        'Loans from £25,000 to £1m available',
      ],
    },
    {
      title: 'Development finance',
      items: [
        'Rates from 6.25%',
        'Up to 70% LTV',
        'Experienced developers',
        'Loans from £150,000 to £5m available',
      ],
    },
    {
      title: 'Buy to let',
      items: [
        'Rates from 4.99%',
        'Up to 80% LTV',
        'Portfolio landlords accepted',
        'Loans from £50,000 to £2m available',
      ],
    },
    {
      title: 'Second charge',
      items: [
        'Rates from 5.75%',
        'Up to 75% LTV',
        'Debt consolidation accepted',
        'Loans from £10,000 to £500k available',
      ],
    },
  ],
  Residential: [
    {
      title: 'First time buyer',
      items: [
        'Rates from 4.29%',
        'Up to 95% LTV',
        'New build accepted',
        'Loans from £50,000 to £1m available',
      ],
    },
    {
      title: 'Home mover',
      items: [
        'Rates from 4.19%',
        'Up to 90% LTV',
        'CCJs accepted',
        'Loans from £50,000 to £1m available',
      ],
    },
    {
      title: 'Remortgage',
      items: [
        'Rates from 4.09%',
        'Up to 85% LTV',
        'Debt consolidation accepted',
        'Loans from £25,000 to £750k available',
      ],
    },
    {
      title: 'Let to buy',
      items: [
        'Rates from 4.49%',
        'Up to 80% LTV',
        'Portfolio landlords welcome',
        'Loans from £50,000 to £1m available',
      ],
    },
  ],
  'Help to buy': [
    {
      title: 'Help to Buy equity loan',
      items: [
        'Rates from 3.99%',
        'Up to 75% LTV',
        'Government backed scheme',
        'New build properties only',
      ],
    },
    {
      title: 'Shared ownership',
      items: [
        'Rates from 4.29%',
        'Up to 95% LTV',
        'Housing association properties',
        'Staircasing available',
      ],
    },
  ],
  'Right to buy': [
    {
      title: 'Council property purchase',
      items: [
        'Rates from 4.49%',
        'Up to 100% LTV with discount',
        'Local authority properties',
        'Loans up to £500k available',
      ],
    },
    {
      title: 'Right to acquire',
      items: [
        'Rates from 4.59%',
        'Up to 100% LTV with discount',
        'Housing association properties',
        'Loans up to £400k available',
      ],
    },
  ],
  'Product transfers': [
    {
      title: 'Rate switch',
      items: [
        'No valuation required',
        'Quick processing',
        'Same property, better rate',
        'Available to existing customers',
      ],
    },
    {
      title: 'Additional borrowing',
      items: [
        'Top-up loans available',
        'Home improvements',
        'Debt consolidation',
        'Subject to affordability',
      ],
    },
    {
      title: 'Term extension',
      items: [
        'Extend your mortgage term',
        'Reduce monthly payments',
        'No early repayment charges',
        'Quick decision',
      ],
    },
  ],
}
