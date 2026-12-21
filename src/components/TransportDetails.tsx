import type { TransportDetails as TransportDetailsData } from '../types';
import { ExternalLink, TrainFront } from '../icons';

export default function TransportDetails({ details, compact = false }: { details: TransportDetailsData; compact?: boolean }) {
  const walkOnly = /^步行/.test(details.board) && !details.transfer && !details.transferLine;
  const summary = [details.board, details.transferLine, details.alight, details.duration].filter(Boolean).join(' · ');
  if (walkOnly) return <p className="transport-walk-summary"><b>步行</b>{details.walk ?? details.duration}</p>;
  if (compact) return <p className="transport-compact-summary"><b>交通</b>{summary}</p>;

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
  return <details className="transport-details">
    <summary><TrainFront size={15} /><b>交通方式</b><span>{summary}</span></summary>
    <dl>{rows.filter(([, value]) => value).map(([label, value]) => <div className="transport-detail-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {details.sourceUrl && <a href={details.sourceUrl} target="_blank" rel="noreferrer">{details.sourceLabel ?? '官方交通資訊'} <ExternalLink size={12} /></a>}
    {details.sources?.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label} <ExternalLink size={12} /></a>)}
  </details>;
}
