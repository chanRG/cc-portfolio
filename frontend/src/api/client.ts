import type { PortfolioData, ContactRequest, ContactResponse } from '../types/portfolio';

const API_BASE = '/api/v1';

export async function getPortfolio(): Promise<PortfolioData> {
  const res = await fetch(`${API_BASE}/portfolio`);
  if (!res.ok) throw new Error('Failed to fetch portfolio data');
  return res.json();
}

export async function submitContact(data: ContactRequest): Promise<ContactResponse> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to submit contact form');
  return res.json();
}
