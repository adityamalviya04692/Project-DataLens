import { useEffect, useRef, useState } from 'react';

/* Landing hero: the bundled sample (public/sample/orders.csv) being profiled, replayed as a
   printout. Columns land one by one with their type stamp, null bars fill, distinct counts tick
   up and issues get flagged; then the summary. All figures are the sample file's real profile.
   Derived from elapsed time, paused off-screen; reduced motion shows the finished printout. */

const LOOP = 13;
const COLS = [
  { name: 'order_id', type: 'VARCHAR', nulls: 0, distinct: 2000, flag: '40 duplicate ids' },
  { name: 'order_date', type: 'DATE', nulls: 0, distinct: 669 },
  { name: 'city', type: 'VARCHAR', nulls: 0.8, distinct: 17 },
  { name: 'unit_price', type: 'DOUBLE', nulls: 0, distinct: 1998 },
  { name: 'discount_pct', type: 'INTEGER', nulls: 7.7, distinct: 6 },
  { name: 'rating', type: 'INTEGER', nulls: 10.9, distinct: 6, flag: '10.9% missing' },
  { name: 'delivery_days', type: 'MIXED', nulls: 0, distinct: 11, flag: 'numbers and text' },
  { name: 'currency', type: 'VARCHAR', nulls: 0, distinct: 1, flag: 'one value only' },
];
const STEP = 0.55;
const START = 0.4;
const ease = (p: number) => 1 - (1 - p) ** 3;

export default function ProfileReplay() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [t, setT] = useState(reduce ? 9 : 0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let start = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start = performance.now() - t * 1000;
    });
    if (root.current) io.observe(root.current);
    const tick = (now: number) => {
      if (visible) setT(((now - start) / 1000) % LOOP);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const done = t >= START + COLS.length * STEP + 0.4;
  const issues = COLS.filter((c, i) => c.flag && t >= START + i * STEP + 0.35).length;

  return (
    <div className={`profile-replay${t > LOOP - 0.5 ? ' fading' : ''}`} ref={root} role="img" aria-label="The sample orders file being profiled: 2,040 rows, 14 columns, 4 issues found">
      <div className="pr-head">
        <b>profile(orders.csv)</b>
        <span>{done ? '2,040 rows · 14 columns' : 'profiling…'}</span>
      </div>
      <ol className="pr-rows">
        {COLS.map((c, i) => {
          const p = Math.max(0, Math.min(1, (t - START - i * STEP) / 0.45));
          if (p <= 0) return <li key={c.name} className="pr-row pending" aria-hidden="true" />;
          return (
            <li key={c.name} className={`pr-row${c.flag && p >= 0.8 ? ' flagged' : ''}`}>
              <code>{c.name}</code>
              <span className={`pr-type t-${c.type.toLowerCase()}`}>{c.type}</span>
              <span className="pr-null" title={`${c.nulls}% null`}><i style={{ transform: `scaleX(${(ease(p) * Math.max(c.nulls, 0.6)) / 12})` }} /></span>
              <span className="pr-distinct">{Math.round(ease(p) * c.distinct).toLocaleString()}</span>
              {c.flag && p >= 0.8 && <em>{c.flag}</em>}
            </li>
          );
        })}
      </ol>
      <div className={`pr-foot${done ? ' on' : ''}`}>
        <span>{issues} issue{issues === 1 ? '' : 's'} found</span>
        <span className="pr-legend"><i /> null share · distinct values</span>
      </div>
    </div>
  );
}
