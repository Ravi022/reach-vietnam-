const VIEW_W = 1000;
const VIEW_H = 463;

type Place = {label: string; lon: number; lat: number};

const origin: Place = {label: 'Vietnam', lon: 105.83, lat: 21.03};
const destinations: Place[] = [
  {label: 'Europe', lon: 4.48, lat: 51.92},
  {label: 'Middle East', lon: 55.27, lat: 25.2},
  {label: 'East Asia', lon: 121.47, lat: 31.23},
  {label: 'North America', lon: -118.24, lat: 34.05},
  {label: 'Oceania', lon: 151.21, lat: -33.87},
];

function project({lon, lat}: Place) {
  return {x: ((lon + 180) / 360) * VIEW_W, y: ((90 - lat) / 180) * VIEW_H};
}

function arcPath(from: {x: number; y: number}, to: {x: number; y: number}) {
  const mx = (from.x + to.x) / 2;
  const lift = Math.max(36, Math.abs(from.x - to.x) * 0.16);
  const my = Math.min(from.y, to.y) - lift;
  return `M${from.x},${from.y} Q${mx},${my} ${to.x},${to.y}`;
}

export default function TradeRouteMap() {
  const o = project(origin);
  return (
    <figure className="home-map">
      <div className="home-map-chart">
        <img src="/images/world-map.svg" alt="" loading="lazy" decoding="async" width={1602} height={742} />
        <svg className="home-map-overlay" viewBox={'0 0 ' + VIEW_W + ' ' + VIEW_H} aria-hidden="true">
          {destinations.map(d => <path key={d.label} className="home-map-route" d={arcPath(o, project(d))} fill="none"/>)}
          {destinations.map(d => {
            const p = project(d);
            return <circle key={d.label} className="home-map-dot" cx={p.x} cy={p.y} r={5}/>;
          })}
          <circle className="home-map-origin-ping" cx={o.x} cy={o.y} r={7}/>
          <circle className="home-map-origin" cx={o.x} cy={o.y} r={6}/>
        </svg>
      </div>
      <figcaption>
        <span>Vietnam · International trade</span>
        <span className="home-map-legend">{destinations.map(d => d.label).join(' · ')}</span>
      </figcaption>
    </figure>
  );
}
