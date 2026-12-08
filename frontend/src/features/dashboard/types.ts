/** GET /api/v1/dashboard -> DashboardPayload. Every number comes from the database; the UI invents none. */
export interface StatCardData { key: string; label: string; value: number | string; unit?: string; deltaPct?: number | null; hint?: string }
export interface ChartPoint { label: string; value: number }
export interface ChartData { id: string; title: string; type: 'line' | 'area' | 'bar'; data: ChartPoint[]; unit?: string }
export interface TableData { id: string; title: string; columns: { key: string; label: string }[]; rows: Record<string, string | number | null>[] }
export interface DashboardPayload { role: string; asOf: string; cards: StatCardData[]; charts: ChartData[]; tables: TableData[] }
