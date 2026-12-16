export interface DayRoute { origin: string; destination: string; waypoints?: string[]; mode: 'transit' | 'walking' }
const route = (origin: string, destination: string, waypoints: string[] = [], mode: DayRoute['mode'] = 'transit'): DayRoute => ({ origin, destination, waypoints, mode });
export const dayRoutes: Record<number, DayRoute> = {
  1: route('Kansai International Airport Terminal 1', 'Dotonbori Osaka', ['Apartment Hotel 11 Dotonbori 8', 'Namba Yasaka Shrine', 'Namba City', 'Osaka Castle Park', 'Shinsekai Osaka']),
  2: route('Apartment Hotel 11 Dotonbori 8', 'Apartment Hotel 11 Dotonbori 8', ['RURI KIMONO Kyoto', 'Kiyomizu-dera Kyoto', 'SEIVI ARTISANAL MATCHA and ROASTED Kyoto', 'Fushimi Inari Taisha', 'Kyoto Tower']),
  3: route('Apartment Hotel 11 Dotonbori 8', 'Universal CityWalk Osaka', ['Universal Studios Japan']),
  4: route('Apartment Hotel 11 Dotonbori 8', 'Midosuji Osaka', ['Kuromon Market Osaka', 'Katsuoji Temple Osaka', 'Hankyu Umeda Main Store', 'Nakanoshima Park Osaka']),
  5: route('Apartment Hotel 11 Dotonbori 8', 'Kansai International Airport Terminal 1'),
};
export function directionsUrl(day: number) {
  const plan = dayRoutes[day];
  if (!plan) return 'https://www.google.com/maps';
  const params = new URLSearchParams({ api: '1', origin: plan.origin, destination: plan.destination, travelmode: plan.mode });
  if (plan.waypoints?.length) params.set('waypoints', plan.waypoints.join('|'));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
