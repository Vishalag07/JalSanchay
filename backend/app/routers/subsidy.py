from fastapi import APIRouter, HTTPException
from typing import List, Optional
from datetime import datetime

router = APIRouter()


class SubsidyScheme:
  def __init__(self, **data):
    self.__dict__.update(data)


DATASET: List[SubsidyScheme] = [
  SubsidyScheme(
    id='KA-RWH-2025-01',
    title='Karnataka Rooftop Rainwater Harvesting Subsidy',
    authority='Urban Development Dept., Govt. of Karnataka',
    state='Karnataka',
    cities=['Bengaluru', 'Mysuru', 'Mangaluru'],
    schemeType='rooftop_rwh',
    startDate='2025-01-15',
    endDate='2026-03-31',
    status='ongoing',
    coverageRate=0.35,
    maxCapINR=50000,
    description='Financial assistance for rooftop RWH installation in urban households and institutions.',
    detailsUrl='https://example.gov.in/ka-rwh',
  ),
  SubsidyScheme(
    id='KA-AR-2025-02',
    title='Artificial Recharge – Borewell Recharge Support',
    authority='Minor Irrigation Dept., Govt. of Karnataka',
    state='Karnataka',
    cities=['Bengaluru Rural', 'Tumakuru', 'Kolar'],
    schemeType='artificial_recharge',
    startDate='2025-06-01',
    endDate=None,
    status='ongoing',
    coverageRate=0.4,
    maxCapINR=80000,
    description='Support for percolation pits, recharge shafts, and injection wells to augment groundwater.',
    detailsUrl='https://example.gov.in/ka-ar',
  ),
  SubsidyScheme(
    id='DL-RWH-2024-11',
    title='Delhi Rooftop RWH Rebate',
    authority='Delhi Jal Board',
    state='Delhi',
    cities=['New Delhi'],
    schemeType='rooftop_rwh',
    startDate='2024-04-01',
    endDate='2025-12-31',
    status='ongoing',
    coverageRate=0.25,
    maxCapINR=40000,
    description='Rebate for approved rooftop rainwater harvesting systems for residential societies.',
    detailsUrl='https://example.gov.in/dl-rwh',
  ),
]


@router.get("/subsidies")
def list_subsidies(state: str, city: Optional[str] = None, schemeType: Optional[str] = None):
  city_norm = (city or '').strip().lower()
  st = state.strip().lower()
  stype = (schemeType or '').strip() or None
  out = []
  for s in DATASET:
    if s.state.lower() != st:
      continue
    if stype and s.schemeType != stype:
      continue
    if city_norm and not any((c or '').lower() == city_norm for c in (s.cities or [])):
      continue
    out.append(s.__dict__)
  return {"schemes": out, "count": len(out), "timestamp": datetime.utcnow().isoformat()}


