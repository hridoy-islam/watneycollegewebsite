"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&display=swap');
.ac{--bg:#ffffff;--ink:#14181f;--mute:#5b6573;--line:#e2e6eb;--panel:#f4f6f8;--term:#2f5d8a;--red:#c8102e;--hatch:#eef0f3;--c4:#1f4e8c;--c3:#0f7a6b;--c2:#b4532a;--hero:#163b6b;
background:var(--bg);color:var(--ink);font:16px/1.55 Manrope,system-ui,sans-serif;overflow-x:clip}
.ac *{box-sizing:border-box;min-width:0}
.ac .band{padding:clamp(24px,4vw,56px) max(5vw,16px)}
.ac .wrap{max-width:1240px;margin:0 auto}
.ac h1{font-size:clamp(32px,5vw,48px);line-height:1.05;margin:0 0 8px;font-weight:800;text-wrap:balance;color:inherit}
.ac h2{font-size:26px;line-height:1.15;margin:0 0 14px;font-weight:800;text-wrap:balance}
.ac h3{font-size:18px;margin:0 0 6px}
.ac .sub{color:var(--mute);margin:0}
.ac .meta{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:14px;font-size:14px;color:var(--mute)}
.ac .meta b{color:var(--ink);font-weight:700}
.ac .hero{background:var(--hero);color:#fff}.ac .hero .sub,.ac .hero .meta{color:#c9d6e8}.ac .hero .meta b{color:#fff}.ac .hero .blank{background:#fff;color:#c8102e;border-color:#fff}
.ac .blank{display:inline-block;line-height:1.3;min-width:2.6em;padding:0 6px;border:1.5px dashed var(--red);border-radius:4px;color:var(--red);font-weight:700;text-align:center;white-space:nowrap}
.ac .planner{border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:0}
.ac .scroll{overflow-x:auto}
.ac .grid{min-width:860px}
.ac .months,.ac .lane{display:grid;grid-template-columns:190px minmax(0,1fr)}
.ac .months>div:last-child{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}
.ac .months span{font-size:13px;font-weight:700;padding:10px 6px;border-left:1px solid var(--line);color:var(--mute)}
.ac .months span i{font-style:normal;font-weight:400;display:block;font-size:13px}
.ac .lane{border-top:1px solid var(--line)}
.ac .lab{padding:14px;font-size:14px;font-weight:700;background:var(--panel);line-height:1.3;border-left:5px solid var(--cc,transparent);display:flex;flex-direction:column;justify-content:center}
.ac .lab small{display:block;font-weight:400;color:var(--mute);font-size:13px;white-space:nowrap}
.ac .track{position:relative;height:84px;background:repeating-linear-gradient(90deg,transparent 0 calc(100%/12 - 1px),var(--line) calc(100%/12 - 1px) calc(100%/12))}
.ac .blk{position:absolute;top:20px;height:52px;z-index:2;background:var(--cc,var(--term));box-shadow:0 1px 2px rgb(0 0 0/.15);border-radius:6px;color:#fff;padding:6px 8px;font-size:13px;line-height:1.25;overflow:hidden}
.ac .blk b{display:block;font-size:13px}
.ac .gap{position:absolute;top:36px;height:20px;z-index:1;border-top:2px dotted var(--mute);border-bottom:2px dotted var(--mute);opacity:.55}
.ac .pin{position:absolute;top:6px;height:10px;width:2px;background:var(--red);z-index:3}
.ac .pin::after{content:"";position:absolute;top:-3px;left:-2px;width:6px;height:6px;border-radius:50%;background:var(--red)}
.ac .key{display:flex;flex-wrap:wrap;gap:8px 22px;padding:12px 14px;font-size:13px;color:var(--mute);border-top:1px solid var(--line)}
.ac .key i{display:inline-block;width:14px;height:10px;border-radius:2px;margin-right:6px;vertical-align:middle}
.ac .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:18px}
.ac .sheet{border:1px solid var(--line);border-radius:10px;padding:0;background:var(--bg);overflow:hidden;border-top:6px solid var(--cc)}
.ac .sheet>h3{padding:18px 20px 2px;margin:0;min-height:84px;display:flex;align-items:flex-end}
.ac .sheet>.q{min-height:3.2em;padding:0 20px;font-size:13px;color:var(--mute);margin-bottom:12px}
.ac .sheet>dl,.ac .sheet>table{margin:0 20px 18px;width:calc(100% - 40px)}
.ac dl{display:grid;grid-template-columns:122px minmax(0,1fr);gap:0;font-size:15px}
.ac dl>*{padding:7px 0;border-bottom:1px solid var(--line)}
.ac dt{color:var(--mute)}.ac dd{margin:0;font-weight:600;text-align:left}
.ac table{border-collapse:collapse;width:100%;font-size:14px}
.ac th,.ac td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.ac th{font-size:13px;color:var(--mute);font-weight:700}
.ac td.n,.ac th.n{text-align:right;white-space:nowrap}
.ac .tt{table-layout:fixed}.ac .tt td,.ac .tt th{padding:11px 12px}.ac .tt tbody tr:nth-child(odd){background:var(--panel)}
.ac .dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}
.ac .note{font-size:13px;color:var(--mute);margin:10px 0 0}
.ac .panel{background:var(--panel)}
.ac .src{font-size:13px;color:var(--mute)}
@media(max-width:600px){.ac .tt{table-layout:auto}.ac .tt colgroup{display:none}.ac table{font-size:13px}.ac .stack thead{display:none}.ac .stack tr{display:grid;padding-block:10px}.ac .stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.ac .stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal;color:var(--mute)}}
`;

const Blank = () => <span className="blank">TBC</span>;

const S = new Date(2026, 8, 1);
const E = new Date(2027, 8, 1);
const SPAN = +E - +S;
const pc = (d: Date) => (((+d - +S) / SPAN) * 100).toFixed(3) + "%";
const D = (y: number, m: number, d: number) => new Date(y, m - 1, d);
const nextDay = (d: Date) => new Date(+d + 864e5);
const fmt = (d: Date) =>
  d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

type Term = { t: string; w: string; s: Date; e: Date };

const l4 = [
  { t: "Term 1", w: "1–9", s: D(2026, 10, 5), e: D(2026, 12, 4), c: "23", g: "184", name: "Foundations of Professional Practice and Development" },
  { t: "Term 2", w: "10–18", s: D(2027, 1, 11), e: D(2027, 3, 11), c: "23", g: "184", name: "Leadership, Partnership and Professional Practice" },
  { t: "Term 3", w: "19–29", s: D(2027, 4, 26), e: D(2027, 6, 30), c: "24", g: "160", name: "Safety, Safeguarding, Quality and Health Awareness" },
];
const bh: [Date, string][] = [
  [D(2026, 12, 25), "Christmas Day"],
  [D(2026, 12, 28), "Boxing Day (substitute day)"],
  [D(2027, 1, 1), "New Year's Day"],
  [D(2027, 3, 26), "Good Friday"],
  [D(2027, 3, 29), "Easter Monday"],
  [D(2027, 5, 3), "Early May bank holiday"],
  [D(2027, 5, 31), "Spring bank holiday"],
  [D(2027, 8, 30), "Summer bank holiday"],
];
const l3: Term[] = [
  { t: "Term 1", w: "1–8", s: D(2027, 1, 18), e: D(2027, 3, 11) },
  { t: "Term 2", w: "9–16", s: D(2027, 4, 5), e: D(2027, 6, 3) },
];
const l2: Term[] = [
  { t: "Term 1", w: "1–7", s: D(2027, 1, 19), e: D(2027, 3, 5) },
  { t: "Term 2", w: "8–13", s: D(2027, 3, 30), e: D(2027, 5, 7) },
];
const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

const blockStyle = (x: { s: Date; e: Date }): CSSProperties => ({
  left: pc(x.s),
  width: `calc(${pc(nextDay(x.e))} - ${pc(x.s)})`,
});
const gapStyle = (a: Date, b: Date): CSSProperties => ({
  left: pc(a),
  width: `calc(${pc(b)} - ${pc(a)})`,
});

const Pins = () => (
  <>
    {bh.map(([d, n]) => (
      <div key={n} className="pin" style={{ left: pc(d) }} title={n} />
    ))}
  </>
);

const Blocks = ({ terms }: { terms: { t: string; w: string; s: Date; e: Date }[] }) => (
  <>
    {terms.map((x) => (
      <div key={x.t} className="blk" style={blockStyle(x)}>
        <b>{x.t}</b>Wks {x.w}
      </div>
    ))}
  </>
);

const Lane = ({ cc, title, sub, code, children }: { cc: string; title: string; sub: string; code: string; children: ReactNode }) => (
  <div className="lane" style={{ "--cc": `var(${cc})` } as CSSProperties}>
    <div className="lab">
      {title}
      <small>{sub}</small>
      <small>{code}</small>
    </div>
    <div className="track">{children}<Pins /></div>
  </div>
);

const termRows: (string)[][] = [
  ...l4.map((x) => ["Level 4", x.t, x.w, fmt(x.s), fmt(x.e), x.c, x.g]),
  ["Level 3", "Term 1", "1–8", fmt(l3[0].s), fmt(l3[0].e), "26", "208"],
  ["Level 3", "Term 2", "9–16", fmt(l3[1].s), fmt(l3[1].e), "32", "256"],
  ["Level 2", "Term 1", "1–7", fmt(l2[0].s), fmt(l2[0].e), "18", "144"],
  ["Level 2", "Term 2", "8–13", fmt(l2[1].s), fmt(l2[1].e), "18", "144"],
];
const cv: Record<string, string> = { "Level 4": "--c4", "Level 3": "--c3", "Level 2": "--c2" };
const heads = ["Course", "Term", "Weeks", "Starts", "Ends", "Credits", "GLH"];

const sheets: { c: string; h: string; q: string; d: [string, ReactNode][]; t: [string, string][] }[] = [
  {
    c: "--c4",
    h: "Level 4 Diploma in Adult Care",
    q: "610/2969/5 · Ofqual regulated · Skills for Care approved",
    d: [["Academic year", "2026–2027"], ["Intake", "October 2026"], ["Delivery days", "Monday and Thursday"], ["Teaching weeks", "29"], ["Credits", "70"], ["GLH", "560 hours"], ["TQT", "700 hours"], ["Weekly hours", "25"], ["Minimum age", "18"]],
    t: l4.map((x) => [x.t, x.name]),
  },
  {
    c: "--c3",
    h: "Level 3 Diploma in Adult Care",
    q: "610/7105/5 · Ofqual regulated · Skills for Care approved",
    d: [["Academic year", "2026–2027"], ["Intake", "January 2027"], ["Delivery days", "Monday and Thursday"], ["Teaching weeks", "16"], ["Credits", "58"], ["GLH", "464 hours"], ["TQT", "580 hours"], ["Weekly hours", "25"], ["Minimum age", "16"]],
    t: [["Term 1", "Weeks 1–8: Ways of Working to Positive Risk-Taking"], ["Term 2", "Weeks 9–16: Choice and Independence to Medication Administration"]],
  },
  {
    c: "--c2",
    h: "Level 2 Adult Social Care Certificate",
    q: "610/4009/5 · Ofqual regulated · Skills for Care approved",
    d: [["Academic year", "2026–2027"], ["Intake", "January 2027"], ["Delivery days", "Tuesday and Friday"], ["Teaching weeks", "13"], ["Credits", "36"], ["GLH", "288 hours"], ["TQT", "360 hours"], ["Weekly hours", "21"], ["Minimum age", "18"]],
    t: [["Term 1", "Weeks 1–7: Foundations of Adult Care Practice"], ["Term 2", "Weeks 8–13: Professional Practice and Safety in Adult Care"]],
  },
];

export default function AcademicCalendarPage() {
  return (
    <div className="ac min-h-screen relative overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Hero Section */}
      <section className="relative bg-ocean-breeze py-16">
        <div className="container mx-auto px-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center "
          >
            <div className="w-16 h-16 bg-watney-blue-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-8 h-8 text-watney-blue-primary" />
            </div>
            <h1 className="text-4xl lg:text-5xl text-black font-bold mb-3">
              Academic <span className="text-watney-blue-primary">Calendar</span> 2026–27
            </h1>
            <p className="text-black/70 mb-5">
              Watney College · 80-82 Nelson Street, Whitechapel, London E1 2DY
            </p>
            <div className="flex flex-wrap justify-center gap-3 items-center">
              <span className="bg-watney-blue-primary/10 border border-watney-blue-primary/20 rounded-full px-4 py-1.5 text-xs text-watney-blue-primary font-medium">
                UKPRN <b>10087811</b>
              </span>
              <span className="bg-watney-blue-primary/10 border border-watney-blue-primary/20 rounded-full px-4 py-1.5 text-xs text-watney-blue-primary font-medium">
                Awarding body <b>NQual</b>
              </span>
              <span className="bg-watney-blue-primary/10 border border-watney-blue-primary/20 rounded-full px-4 py-1.5 text-xs text-watney-blue-primary font-medium">
                Courses <b>Level 2, Level 3, Level 4</b>
              </span>
              <span className="bg-watney-blue-primary/10 border border-watney-blue-primary/20 rounded-full px-4 py-1.5 text-xs text-watney-blue-primary font-medium">
                Anything not yet confirmed is shown as <Blank />
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 28, position: "relative", zIndex: 20 }}>
        <div className="wrap">
          <div className="planner">
            <div className="scroll">
              <div className="grid">
                <div className="months">
                  <div className="lab" style={{ padding: "10px 12px" }}>2026–27</div>
                  <div>
                    {months.map((m, i) => (
                      <span key={m}>{m}<i>{i < 4 ? 2026 : 2027}</i></span>
                    ))}
                  </div>
                </div>
                <Lane cc="--c4" title="Level 4 Diploma" sub="Adult Care" code="610/2969/5">
                  <Blocks terms={l4} />
                  <div className="gap" style={gapStyle(D(2026, 12, 5), D(2027, 1, 11))} />
                  <div className="gap" style={gapStyle(D(2027, 3, 12), D(2027, 4, 26))} />
                </Lane>
                <Lane cc="--c3" title="Level 3 Diploma" sub="Adult Care" code="610/7105/5">
                  <Blocks terms={l3} />
                  <div className="gap" style={gapStyle(nextDay(l3[0].e), l3[1].s)} />
                </Lane>
                <Lane cc="--c2" title="Level 2 Certificate" sub="Adult Social Care" code="610/4009/5">
                  <Blocks terms={l2} />
                  <div className="gap" style={gapStyle(nextDay(l2[0].e), l2[1].s)} />
                </Lane>
              </div>
            </div>
            <div className="key">
              <span><i style={{ background: "var(--c4)" }} />Level 4 term</span>
              <span><i style={{ background: "var(--c3)" }} />Level 3 term</span>
              <span><i style={{ background: "var(--c2)" }} />Level 2 term</span>
              <span><i style={{ background: "var(--red)", width: 4 }} />Bank holiday</span>
              <span>Dotted line: no teaching scheduled between terms</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0, position: "relative", zIndex: 20 }}>
        <div className="wrap">
          <h2>Terms</h2>
          <div className="scroll">
            <table className="stack tt">
              <colgroup>
                {[16, 12, 12, 20, 20, 10, 10].map((w, i) => (
                  <col key={i} style={{ width: `${w}%` }} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  {heads.map((h, i) => (
                    <th key={h} className={i > 4 ? "n" : undefined}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {termRows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, i) => (
                      <td key={i} data-l={heads[i]} className={i > 4 ? "n" : undefined}>
                        {i === 0 ? (
                          <>
                            <span className="dot" style={{ background: `var(${cv[c]})` }} />
                            <b>{c}</b>
                          </>
                        ) : (
                          c
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">
            Level 4 months follow the Level 4 handbook. Level 2 and Level 3 months follow the proposed dates for the January 2027 intake. Level 3 term credits and GLH are added up from its unit tables.
          </p>
        </div>
      </section>

      <section className="band panel" style={{ position: "relative", zIndex: 20 }}>
        <div className="wrap">
          <h2>Course sheets</h2>
          <div className="cols">
            {sheets.map((s) => (
              <article key={s.h} className="sheet" style={{ "--cc": `var(${s.c})` } as CSSProperties}>
                <h3>{s.h}</h3>
                <div className="q">{s.q}</div>
                <dl>
                  {s.d.map(([a, b]) => (
                    <div key={a} style={{ display: "contents" }}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
                <table>
                  <tbody>
                    {s.t.map(([a, b]) => (
                      <tr key={a}>
                        <td style={{ whiteSpace: "nowrap", fontWeight: 700 }}>{a}</td>
                        <td>{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="band" style={{ paddingTop: 40, paddingBottom: 48, position: "relative", zIndex: 20 }}>
        <div className="wrap">
          <p className="src">
            Sources: Level 4 Diploma in Adult Care handbook (Academic Year 2026-2027); Level 3 Diploma in Adult Care handbook (Version 1.0 2026); Level 2 Adult Social Care Certificate handbook (February 2026); Level 2 and 3 proposed dates; 2025-26 Academic Calendar (UKPRN only); gov.uk bank holidays (planner markers).
          </p>
        </div>
      </footer>
    </div>
  );
}
