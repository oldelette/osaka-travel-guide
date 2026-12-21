import { useState } from 'react';
import { ExternalLink, MapPin, TrainFront } from '../icons';

type AirportChoice = 'rapit-taxi' | 'express-metro';
const nankaiUrl = 'https://www.nankai.co.jp/tc_railway/traffic/express/rapit.html';
const digitalRapitUrl = 'https://www.nankai.co.jp/traffic/digital/rapit.html';
const metroUrl = 'https://subway.osakametro.co.jp/station_guide/S/S17/';
const hotelUrl = 'https://apt11.jp/en/stays/0c2842db-e0ed-4abd-8811-15882070ffd0';
const nankaiToHotelWalk = 'https://www.google.com/maps/dir/?api=1&origin=Nankai+Namba+Station&destination=Apartment+Hotel+11+Dotonbori+8&travelmode=walking';
const nankaiToHotelTaxi = 'https://www.google.com/maps/dir/?api=1&origin=Nankai+Namba+Station&destination=Apartment+Hotel+11+Dotonbori+8&travelmode=driving';

export default function AirportRouteGuide() {
  const [choice, setChoice] = useState<AirportChoice>('rapit-taxi');
  const isRapit = choice === 'rapit-taxi';
  const routeUrl = isRapit
    ? 'https://www.google.com/maps/dir/?api=1&origin=Kansai+Airport+Station&destination=Nankai+Namba+Station&travelmode=transit'
    : 'https://www.google.com/maps/dir/?api=1&origin=Kansai+Airport+Station&destination=Apartment+Hotel+11+Dotonbori+8&travelmode=transit&waypoints=Nankai+Namba+Station%7CNamba+Station+Osaka+Metro%7CNippombashi+Station+Osaka';

  return <div id="airport-route" className="airport-guide mt-7 border-t border-[var(--line)] pt-7">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <span className="section-label">ARRIVAL GUIDE · KIX TO HOTEL</span>
        <h3 className="mt-2 font-[var(--serif)] text-2xl font-medium text-[var(--navy)]">關西機場 → 道頓堀住宿</h3>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#66736f]">兩種方案都先搭南海電鐵到南海難波站。方案 A 用 Rapi:t 指定席，再搭計程車到飯店；方案 B 用空港急行省車資，再轉 Metro 一站、步行到飯店。</p>
      </div>
      <div className="flex flex-wrap gap-2"><a className="touch-link inline-flex min-h-11 items-center gap-2 border border-[#c9c4b8] px-4 py-2 text-sm text-[var(--navy)] no-underline hover:bg-[var(--navy)] hover:text-white" href={routeUrl} target="_blank" rel="noreferrer"><MapPin size={16}/>{isRapit ? 'Rapi:t 鐵道路線' : '空港急行＋Metro 路線'}<ExternalLink size={14}/></a>{isRapit && <a className="touch-link inline-flex min-h-11 items-center gap-2 border border-[#c9c4b8] px-4 py-2 text-sm text-[var(--navy)] no-underline hover:bg-[var(--navy)] hover:text-white" href={nankaiToHotelTaxi} target="_blank" rel="noreferrer"><MapPin size={16}/>南海難波→飯店計程車路線<ExternalLink size={14}/></a>}</div>
    </div>

    <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1" role="group" aria-label="選擇機場至住宿路線">
      <button type="button" onClick={() => setChoice('rapit-taxi')} aria-pressed={isRapit} className={`touch-link min-h-11 border p-4 text-left transition-colors ${isRapit ? 'border-[var(--orange)] bg-[#f0e7dc]' : 'border-[var(--line)] bg-transparent hover:bg-[#efebe1]'}`}>
        <b className="block font-[var(--serif)] text-base text-[var(--navy)]">方案 A｜Rapi:t＋計程車</b>
        <span className="mt-1 block text-sm leading-6 text-[#65716d]">南海難波前往飯店不用再走地鐵轉乘，四人及行李較省力；計程車跳表，車資依路況。</span>
      </button>
      <button type="button" onClick={() => setChoice('express-metro')} aria-pressed={!isRapit} className={`touch-link min-h-11 border p-4 text-left transition-colors ${!isRapit ? 'border-[var(--orange)] bg-[#f0e7dc]' : 'border-[var(--line)] bg-transparent hover:bg-[#efebe1]'}`}>
        <b className="block font-[var(--serif)] text-base text-[var(--navy)]">方案 B｜空港急行＋Metro</b>
        <span className="mt-1 block text-sm leading-6 text-[#65716d]">南海難波步行轉千日前線，到日本橋後步行約 6–8 分鐘；車資較低，但轉乘和拖行李較多。</span>
      </button>
    </div>

    <div className="mb-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-[#ede9df] px-5 py-4 text-center max-[600px]:grid-cols-1">
      <div><b className="block text-base text-[var(--orange)]">KIX</b><span className="text-sm">關西機場站</span></div><span aria-hidden="true" className="text-[#b9aa99] max-[600px]:rotate-90">→</span>
      <div><b className="block text-base text-[var(--orange)]">南海難波</b><span className="text-sm">{isRapit ? '轉計程車' : '轉大阪 Metro'}</span></div>
    </div>

    <div className="mb-6 grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
      <div className="border-t border-[var(--line)] py-4"><span className="section-label">01 · KIX</span><h4 className="my-2 font-[var(--serif)] text-base">機場站搭南海電鐵</h4><p className="m-0 text-sm leading-7 text-[#66736f]">Rapi:t α 約 34 分、β 約 39 分；空港急行約 43 分（車程依班次）。12/23 當天時刻請查南海官方搜尋。</p></div>
      <div className="border-t border-[var(--line)] py-4"><span className="section-label">02 · FARE CHECKED 2026.12.21</span><h4 className="my-2 font-[var(--serif)] text-base">四位成人參考車資</h4><p className="m-0 text-sm leading-7 text-[#66736f]">空港急行 ¥970／人，不需特急券；四人 ¥3,880。方案 B 再加 Metro 難波→日本橋 ¥190／人，合計 ¥1,160／人、四人 ¥4,640。Rapi:t 普通座 ¥970 基本車票＋¥700 特急券＝¥1,670／人；四人 ¥6,680。南海官方數位組合票目前 ¥1,410／人，四人 ¥5,640；方案 A 另加計程車跳表費。</p></div>
    </div>

    <div className="mb-6 flex items-start gap-3 border-l-2 border-[var(--orange)] bg-[#f0ece2] px-4 py-4">
      <TrainFront className="mt-1 shrink-0 text-[var(--orange)]" size={19}/>
      <p className="m-0 text-sm leading-7 text-[#596662]"><b className="text-[var(--navy)]">目前選擇：{isRapit ? '方案 A｜Rapi:t＋計程車' : '方案 B｜空港急行＋Metro'}</b><br/>{isRapit ? 'Rapi:t 全車指定席，有行李放置區；建議四人一起選位。抵達南海難波後從計程車乘車處上車，直接告知飯店名稱與地址。' : '在南海難波跟隨 Osaka Metro 指標前往千日前線難波站，搭往南巽方向，在日本橋 S17 下車；從 7 號出口到住宿步行約 6–8 分。南海與 Metro 是不同車站區域，轉乘需留步行時間。'}</p>
    </div>

    <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--line)] pt-3">
      <a className="touch-link inline-flex min-h-11 items-center gap-2 text-sm text-[#9d674d]" href={nankaiUrl} target="_blank" rel="noreferrer">南海 Rapi:t 車資與乘車資訊<ExternalLink size={14}/></a>
      <a className="touch-link inline-flex min-h-11 items-center gap-2 text-sm text-[#9d674d]" href={digitalRapitUrl} target="_blank" rel="noreferrer">Rapi:t 數位組合票<ExternalLink size={14}/></a>
      <a className="touch-link inline-flex min-h-11 items-center gap-2 text-sm text-[#9d674d]" href={metroUrl} target="_blank" rel="noreferrer">日本橋站資訊<ExternalLink size={14}/></a>
      <a className="touch-link inline-flex min-h-11 items-center gap-2 text-sm text-[#9d674d]" href={hotelUrl} target="_blank" rel="noreferrer">飯店官方交通說明<ExternalLink size={14}/></a>
      <a className="touch-link inline-flex min-h-11 items-center gap-2 text-sm text-[#9d674d]" href={nankaiToHotelWalk} target="_blank" rel="noreferrer">南海難波至飯店步行地圖<ExternalLink size={14}/></a>
    </div>
    <p className="mt-3 border-t border-[var(--line)] pt-3 text-xs leading-6 text-[#777f79]">Rapi:t 特急券價格與組合票查證日：2026/12/21。空港急行基本票價 ¥970；班次、票價、數位優惠及計程車費可能調整。12 月下旬班表請出發當日再次確認。</p>
  </div>;
}
