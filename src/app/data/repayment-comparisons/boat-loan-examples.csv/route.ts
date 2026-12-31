import { boatComparisonCsv } from '@/lib/boat-loan-examples';

export const dynamic = 'force-static';
export function GET() {
  return new Response(boatComparisonCsv(), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
