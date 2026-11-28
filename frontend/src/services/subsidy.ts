export type SchemeType = 'rooftop_rwh' | 'artificial_recharge';

export interface SubsidyQuery {
  state: string;
  city?: string;
  schemeType: SchemeType;
}

export interface SubsidyScheme {
  id: string;
  title: string;
  authority: string;
  state: string;
  cities?: string[];
  schemeType: SchemeType;
  startDate: string; // ISO
  endDate?: string;  // ISO or undefined if ongoing
  status: 'upcoming' | 'ongoing' | 'ended';
  coverageRate: number; // 0..1
  maxCapINR: number;    // absolute cap
  description: string;
  detailsUrl?: string;
}

// Simple in-memory dataset to simulate real-time API results.
const DATASET: SubsidyScheme[] = [
  {
    id: 'KA-RWH-2025-01',
    title: 'Karnataka Rooftop Rainwater Harvesting Subsidy',
    authority: 'Urban Development Dept., Govt. of Karnataka',
    state: 'Karnataka',
    cities: ['Bengaluru', 'Mysuru', 'Mangaluru'],
    schemeType: 'rooftop_rwh',
    startDate: '2025-01-15',
    endDate: '2026-03-31',
    status: 'ongoing',
    coverageRate: 0.35,
    maxCapINR: 50000,
    description:
      'Financial assistance for rooftop RWH installation in urban households and institutions.',
    detailsUrl: 'https://example.gov.in/ka-rwh',
  },
  {
    id: 'KA-AR-2025-02',
    title: 'Artificial Recharge – Borewell Recharge Support',
    authority: 'Minor Irrigation Dept., Govt. of Karnataka',
    state: 'Karnataka',
    cities: ['Bengaluru Rural', 'Tumakuru', 'Kolar'],
    schemeType: 'artificial_recharge',
    startDate: '2025-06-01',
    endDate: undefined,
    status: 'ongoing',
    coverageRate: 0.4,
    maxCapINR: 80000,
    description:
      'Support for percolation pits, recharge shafts, and injection wells to augment groundwater.',
    detailsUrl: 'https://example.gov.in/ka-ar',
  },
  {
    id: 'DL-RWH-2024-11',
    title: 'Delhi Rooftop RWH Rebate',
    authority: 'Delhi Jal Board',
    state: 'Delhi',
    cities: ['New Delhi'],
    schemeType: 'rooftop_rwh',
    startDate: '2024-04-01',
    endDate: '2025-12-31',
    status: 'ongoing',
    coverageRate: 0.25,
    maxCapINR: 40000,
    description:
      'Rebate for approved rooftop rainwater harvesting systems for residential societies.',
    detailsUrl: 'https://example.gov.in/dl-rwh',
  },
];

export async function fetchSubsidies(query: SubsidyQuery): Promise<SubsidyScheme[]> {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 450));

  const cityNorm = (query.city || '').trim().toLowerCase();
  return DATASET.filter((s) =>
    s.state.toLowerCase() === query.state.trim().toLowerCase() &&
    s.schemeType === query.schemeType &&
    (!cityNorm || (s.cities || []).some((c) => c.toLowerCase() === cityNorm))
  );
}

export function estimateSubsidyAmount(totalCostINR: number, scheme: SubsidyScheme) {
  const eligible = Math.max(0, totalCostINR * scheme.coverageRate);
  const subsidy = Math.min(eligible, scheme.maxCapINR);
  const payable = Math.max(0, totalCostINR - subsidy);
  return { subsidy, payable };
}


