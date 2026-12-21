export interface DayRouteLeg { label: string; origin: string; destination: string; waypoints?: string[]; mode: 'transit' | 'walking' | 'driving' }
export interface DayRoute { id: string; label: string; summary: string; origin: string; destination: string; waypoints?: string[]; mode: 'transit' | 'walking'; legs?: DayRouteLeg[] }
const route = (id: string, label: string, summary: string, origin: string, destination: string, waypoints: string[] = [], mode: DayRoute['mode'] = 'transit', legs?: DayRouteLeg[]): DayRoute => ({ id, label, summary, origin, destination, waypoints, mode, legs });
export const dayRoutes: Record<number, DayRoute[]> = {
  1: [
    route('rapit-taxi', 'A｜Rapi:t＋計程車', 'Rapi:t 到南海難波；計程車到飯店', 'Kansai Airport Station', 'Apartment Hotel 11 Dotonbori 8', [], 'transit', [
      { label: 'Rapi:t｜關西機場→南海難波', origin: 'Kansai Airport Station', destination: 'Nankai Namba Station', mode: 'transit' },
      { label: '計程車｜南海難波→飯店', origin: 'Nankai Namba Station', destination: 'Apartment Hotel 11 Dotonbori 8', mode: 'driving' },
    ]),
    route('express-metro', 'B｜空港急行＋地鐵', '空港急行到南海難波；千日前線到日本橋，再步行', 'Kansai Airport Station', 'Apartment Hotel 11 Dotonbori 8', ['Nankai Namba Station', 'Namba Station Osaka Metro', 'Nippombashi Station Osaka'], 'transit', [
      { label: '空港急行｜關西機場→南海難波', origin: 'Kansai Airport Station', destination: 'Nankai Namba Station', mode: 'transit' },
      { label: 'Metro＋步行｜難波→飯店', origin: 'Nankai Namba Station', destination: 'Apartment Hotel 11 Dotonbori 8', waypoints: ['Namba Station Osaka Metro', 'Nippombashi Station Osaka'], mode: 'transit' },
    ]),
  ],
  2: [
    route('kyoto-main', '主線｜東山＋伏見稻荷＋京都塔', '和服店、東山步行、歸還和服後搭京阪至伏見稻荷；JR 到京都站', 'Apartment Hotel 11 Dotonbori 8', 'Apartment Hotel 11 Dotonbori 8', ['RURI KIMONO Kyoto', 'Kiyomizu-dera Kyoto', 'Ninenzaka Kyoto', 'SEIVI ARTISANAL MATCHA Kyoto', 'RURI KIMONO Kyoto', 'Fushimi Inari Taisha', 'Kyoto Tower'], 'transit', [
      { label: '大阪→瑠璃和服店｜Metro＋京阪', origin: 'Apartment Hotel 11 Dotonbori 8', destination: 'RURI KIMONO Kyoto', mode: 'transit' },
      { label: '東山區｜步行串接', origin: 'RURI KIMONO Kyoto', destination: 'RURI KIMONO Kyoto', waypoints: ['Kiyomizu-dera Kyoto', 'Ninenzaka Kyoto', 'SEIVI ARTISANAL MATCHA Kyoto'], mode: 'walking' },
      { label: '瑠璃→伏見稻荷｜京阪', origin: 'RURI KIMONO Kyoto', destination: 'Fushimi Inari Taisha', waypoints: ['Keihan Kiyomizu-gojo Station'], mode: 'transit' },
      { label: '伏見稻荷→京都塔｜JR 奈良線', origin: 'Fushimi Inari Taisha', destination: 'Kyoto Tower', waypoints: ['JR Inari Station', 'Kyoto Station'], mode: 'transit' },
      { label: '京都→飯店｜JR＋御堂筋線', origin: 'Kyoto Tower', destination: 'Apartment Hotel 11 Dotonbori 8', waypoints: ['Kyoto Station', 'Osaka Station', 'Umeda Station'], mode: 'transit' },
    ]),
    route('kyoto-nishiki', '替代｜錦市場＋御金神社', '以錦市場、御金神社替代伏見稻荷與京都塔；仍須回店還和服', 'Apartment Hotel 11 Dotonbori 8', 'Apartment Hotel 11 Dotonbori 8', ['RURI KIMONO Kyoto', 'Kiyomizu-dera Kyoto', 'Ninenzaka Kyoto', 'Nishiki Market Kyoto', 'Mikane Shrine Kyoto', 'RURI KIMONO Kyoto']),
    route('kyoto-kinkaku', '替代｜金閣寺', '以金閣寺替代清水寺與東山；保留和服租借及 17:00 前歸還', 'Apartment Hotel 11 Dotonbori 8', 'Apartment Hotel 11 Dotonbori 8', ['RURI KIMONO Kyoto', 'Kinkaku-ji Kyoto', 'RURI KIMONO Kyoto', 'Fushimi Inari Taisha', 'Kyoto Tower']),
  ],
  3: [route('usj', '阪神難波線＋JR', '大阪難波 → 西九條轉 JR ゆめ咲線 → Universal City；回程反向搭回', 'Apartment Hotel 11 Dotonbori 8', 'Universal City Station', ['Osaka-Namba Station', 'Nishikujo Station'], 'transit', [
    { label: '去程｜住宿→USJ', origin: 'Apartment Hotel 11 Dotonbori 8', destination: 'Universal City Station', waypoints: ['Osaka-Namba Station', 'Nishikujo Station'], mode: 'transit' },
    { label: '回程｜USJ→住宿', origin: 'Universal City Station', destination: 'Apartment Hotel 11 Dotonbori 8', waypoints: ['Nishikujo Station', 'Osaka-Namba Station'], mode: 'transit' },
  ]),
  ],
  4: [
    route('katsuoji-kuromon', 'A｜黑門市場＋勝尾寺', '黑門市場擇一後往箕面萱野；勝尾寺回梅田', 'Apartment Hotel 11 Dotonbori 8', 'Nakanoshima Park Osaka', ['Kuromon Market Osaka', 'Minoh-Kayano Station', 'Katsuoji Temple', 'Hankyu Umeda Main Store']),
    route('katsuoji-kizu', 'B｜木津市場＋勝尾寺', '木津市場擇一後往箕面萱野；勝尾寺回梅田', 'Apartment Hotel 11 Dotonbori 8', 'Nakanoshima Park Osaka', ['Kizu Wholesale Market Osaka', 'Minoh-Kayano Station', 'Katsuoji Temple', 'Hankyu Umeda Main Store']),
    route('katsuoji-only', 'C｜直接前往勝尾寺', '略過市場，依巴士時間前往箕面萱野', 'Apartment Hotel 11 Dotonbori 8', 'Nakanoshima Park Osaka', ['Minoh-Kayano Station', 'Katsuoji Temple', 'Hankyu Umeda Main Store']),
  ],
  5: [
    route('return-taxi-rapit', '推薦｜計程車＋Rapi:t', '飯店計程車至南海難波；Rapi:t 直達機場', 'Apartment Hotel 11 Dotonbori 8', 'Kansai Airport Terminal 1', [], 'transit', [
      { label: '計程車｜飯店→南海難波', origin: 'Apartment Hotel 11 Dotonbori 8', destination: 'Nankai Namba Station', mode: 'driving' },
      { label: 'Rapi:t｜南海難波→關西機場', origin: 'Nankai Namba Station', destination: 'Kansai Airport Terminal 1', mode: 'transit' },
    ]),
    route('return-walk-express', '省車資｜步行＋空港急行', '步行至南海難波；空港急行直達機場', 'Apartment Hotel 11 Dotonbori 8', 'Kansai Airport Terminal 1', ['Nankai Namba Station'], 'transit', [
      { label: '步行｜飯店→南海難波', origin: 'Apartment Hotel 11 Dotonbori 8', destination: 'Nankai Namba Station', mode: 'walking' },
      { label: '空港急行｜南海難波→關西機場', origin: 'Nankai Namba Station', destination: 'Kansai Airport Terminal 1', mode: 'transit' },
    ]),
  ],
};
export function directionsUrl(day: number, routeId?: string, legIndex?: number) {
  const routes = dayRoutes[day];
  const plan = routes?.find((routeItem) => routeItem.id === routeId) ?? routes?.[0];
  if (!plan) return 'https://www.google.com/maps';
  const leg = legIndex === undefined ? undefined : plan.legs?.[legIndex];
  const params = new URLSearchParams({ api: '1', origin: leg?.origin ?? plan.origin, destination: leg?.destination ?? plan.destination, travelmode: leg?.mode ?? plan.mode });
  const waypoints = leg?.waypoints ?? (leg ? [] : plan.waypoints);
  if (waypoints?.length) params.set('waypoints', waypoints.join('|'));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
