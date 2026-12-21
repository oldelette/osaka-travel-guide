export interface TransportDetails {
  origin: string;
  board: string;
  transfer?: string;
  transferLine?: string;
  alight: string;
  walk?: string;
  duration: string;
  fare?: string;
  note?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  sources?: { label: string; url: string }[];
}
export interface Stop { time: string; title: string; description: string; transit?: string; transport?: TransportDetails; map?: string; optional?: boolean; latitude?: number; longitude?: number; category?: string; nameEn?: string }
export interface DayPlan { day: number; date: string; weekday: string; theme: string; location: string; image: string; stops: Stop[]; note: string }
export interface ChecklistGroup { category: string; stage: '出發前一週' | '出發前一天' | '出門前'; items: string[] }
