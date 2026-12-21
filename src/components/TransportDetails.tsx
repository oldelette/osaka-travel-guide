import type { TransportDetails as TransportDetailsData } from '../types';
import { ExternalLink, TrainFront } from '../icons';

export default function TransportDetails({ details }: { details: TransportDetailsData }) {
  const rows: [string, string | undefined][] = [
    ['起點', details.origin],
    ['搭乘', details.board],
    ['轉乘', details.transfer],
    ['轉乘路線', details.transferLine],
    ['下車', details.alight],
    ['步行', details.walk],
    ['預估時間', details.duration],
    ['票價／支付', details.fare],
    ['提醒', details.note],
  ];
  return <div className="transport-details" aria-label="交通方式">
    <div className="transport-details-title"><TrainFront size={15} /><b>交通方式</b></div>
    <dl>{rows.filter(([, value]) => value).map(([label, value]) => <div className="transport-detail-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {details.sourceUrl && <a href={details.sourceUrl} target="_blank" rel="noreferrer">{details.sourceLabel ?? '官方交通資訊'} <ExternalLink size={12} /></a>}
    {details.sources?.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label} <ExternalLink size={12} /></a>)}
  </div>;
}
