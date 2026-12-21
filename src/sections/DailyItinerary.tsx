import { ExternalLink, MapPin, TrainFront } from '../icons';
import { days } from '../data/itinerary';
import Photo from '../components/Photo';
import StatusBadge from '../components/StatusBadge';
import TransportDetails from '../components/TransportDetails';
import { dayRoutes, directionsUrl } from '../data/dayRoutes';
import type { DayRoute } from '../data/dayRoutes';

function RouteOption({ day, route }: { day: number; route: DayRoute }) {
  return <div className="day-route-option"><b>{route.label}</b><small>{route.summary}</small>{route.legs?.length ? <details className="route-legs"><summary>查看各段地圖（{route.legs.length}）</summary><div>{route.legs.map((leg, legIndex) => <a className="touch-link day-route-link" href={directionsUrl(day, route.id, legIndex)} target="_blank" rel="noreferrer" key={leg.label}><MapPin size={14}/><span>{leg.label}</span><ExternalLink size={12}/></a>)}</div></details> : <a className="touch-link day-route-link" href={directionsUrl(day, route.id)} target="_blank" rel="noreferrer"><MapPin size={14}/><span>開啟 Google Maps 路線</span><ExternalLink size={12}/></a>}</div>;
}

interface DailyItineraryProps { selectedDay: number; selectedIndex: number | null; onSelectStop: (day: number, index: number) => void }
export default function DailyItinerary({ selectedDay, selectedIndex, onSelectStop }: DailyItineraryProps) {
  return (
    <div aria-label="每日行程">
      {days.map((day) => (
        <section className={`day-section day-${day.day}`} id={`day-${day.day}`} key={day.day} aria-labelledby={`day-title-${day.day}`}>
          <div className="day-heading">
            <div>
              <span className="section-label">DAY 0{day.day} <i>·</i> {day.date} {day.weekday}</span>
              <h2 id={`day-title-${day.day}`}>{day.theme}</h2>
              <p>{day.location} <span>／</span> OSAKA TRAVEL NOTES</p>
              <div className="day-quick-facts">
                <span><b>當日重點</b>{day.day === 1 ? '09:00 抵達、難波寄放行李；入住後依體力選大阪城或新世界' : day.day === 2 ? '瑠璃和服、清水寺與東山；17:00 前歸還和服' : day.day === 3 ? 'USJ 全日，園區內依票券安排' : day.day === 4 ? '市場擇一、勝尾寺、梅田與冬季燈飾' : '退房前往 KIX，當日不安排觀光'}</span>
                <span><b>主要移動</b>{day.day === 2 ? '大阪往返京都；市區景點分散，留意轉乘與移動緩衝' : day.day === 3 ? 'JR／園區步行' : day.day === 4 ? '公車與市區電車；分區安排' : day.day === 5 ? '南海電鐵／機場交通' : '大阪市區電車與步行'}</span>
                <div className="day-route-links" aria-label={`DAY 0${day.day} Google Maps 路線`}>
                  {(dayRoutes[day.day] ?? []).slice(0, 1).map((route) => <RouteOption key={route.id} day={day.day} route={route} />)}
                  {(dayRoutes[day.day] ?? []).length > 1 && <details className="day-route-alternatives"><summary>其他路線（{(dayRoutes[day.day] ?? []).length - 1}）</summary>{(dayRoutes[day.day] ?? []).slice(1).map((route) => <RouteOption key={route.id} day={day.day} route={route} />)}</details>}
                </div>
              </div>
            </div>
            <span className="big-day" aria-hidden="true">0{day.day}</span>
          </div>
          <Photo label={day.image} className="day-photo" />
          <div className="day-note"><span>✳</span>{day.day === 1 && <StatusBadge status="important" />}<p>{day.note}</p></div>

          {day.day === 3 && (
            <aside className="usj-map-card" aria-label="日本環球影城官方地圖">
              <div className="usj-map-icon"><MapPin size={19} /></div>
              <div className="usj-map-copy">
                <span className="section-label">OFFICIAL PARK MAP</span>
                <h3>先看園區，再安排動線。</h3>
                <p>使用日本環球影城官方互動地圖，放大或移動查看園區、設施與餐飲位置。</p>
              </div>
              <a href="https://www.usj.co.jp/web/zh/tw/service-guide/parkmap" target="_blank" rel="noreferrer"><span>開啟官方互動地圖</span><ExternalLink size={15} /></a>
            </aside>
          )}

          <div className="timeline">
            {day.stops.map((stop, index) => (
              <article id={`stop-${day.day}-${index}`} className={`stop ${stop.optional ? 'optional' : ''} ${selectedDay === day.day && selectedIndex === index ? 'stop-active' : ''}`} key={`${day.day}-${stop.title}`} onClick={(event) => { if (!(event.target instanceof Element) || !event.target.closest('a')) onSelectStop(day.day, index); }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onSelectStop(day.day, index); }} tabIndex={0}>
                <div className="stop-time">{stop.time}</div>
                <div className="stop-pin"><span /></div>
                <div className="stop-content">
                  <div className="stop-title"><h3>{stop.title}</h3>{stop.optional && <StatusBadge status="flexible" />}</div>
                  <p>{stop.description}</p>
                  {stop.transport && <TransportDetails details={stop.transport} />}
                  {stop.transit && <div className="transit"><TrainFront size={15} /><span>{stop.transit}</span></div>}
                  {stop.map && <a className="map-link" href={stop.map} target="_blank" rel="noreferrer"><MapPin size={14} />Google 地圖 <ExternalLink size={12} /></a>}
                </div>
                {index < day.stops.length - 1 && <div className="timeline-line" />}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
