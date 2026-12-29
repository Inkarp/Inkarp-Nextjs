import styles from "./WebinarTopicIcon.module.css";

// One line drawing per webinar topic, all on a 120 x 120 sheet. Dark lines are
// the instrument, the brand colour is the sample or signal, and the red mark is
// always the thing being measured. Each drawing has one small movement (not for
// visitors who ask for reduced motion).

const n = (value) => Math.round(value * 10) / 10;
const hexagon = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return `${n(cx + r * Math.cos(angle))},${n(cy + r * Math.sin(angle))}`;
  }).join(" ");
const around = (cx, cy, r, degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return [n(cx + r * Math.cos(angle)), n(cy + r * Math.sin(angle))];
};
const wave = (phase) =>
  Array.from({ length: 34 }, (_, i) => `${i ? "L" : "M"}${n(10 + i * 3.03)} ${n(60 + 22 * Math.sin(i * 0.38 + phase))}`).join("");

const DETECTORS = [-132, -98, -64, -32, 32, 64, 98, 132];

const DRAWINGS = {
  // Multi-angle light scattering: laser, particle, ring of detectors.
  scatter: (
    <>
      <rect className={styles.tint} height="22" rx="4" width="22" x="4" y="49" />
      <path className={styles.ink} d="M9 56h12M9 64h12" />
      <path className={styles.redFlow} d="M26 60h27" />
      <path className={styles.faint} d="M75 60h39" />
      {DETECTORS.map((degrees, index) => {
        const [x1, y1] = around(64, 60, 15, degrees);
        const [x2, y2] = around(64, 60, 36, degrees);
        const [cx, cy] = around(64, 60, 44, degrees);
        return (
          <g key={degrees}>
            <path className={styles.flow} d={`M${x1} ${y1}L${x2} ${y2}`} style={{ "--d": `${(index % 4) * -0.3}s` }} />
            <rect className={styles.ink} height="13" rx="2" transform={`rotate(${degrees} ${cx} ${cy})`} width="8" x={cx - 4} y={cy - 6.5} />
          </g>
        );
      })}
      <circle className={styles.fill} cx="64" cy="60" r="10" />
      <circle className={styles.red} cx="64" cy="60" r="3.6" />
    </>
  ),
  // Polysaccharide vaccine: a vial with a sugar chain in it.
  vaccine: (
    <>
      <path className={styles.fillSoft} d="M30 60q10-5 20 0t20 0v36q0 9-9 9H39q-9 0-9-9z" />
      <path className={styles.ink} d="M40 26v7q0 4-4 6-6 4-6 11v46q0 9 9 9h22q9 0 9-9V50q0-7-6-11-4-2-4-6v-7" />
      <rect className={styles.tint} height="16" rx="3" width="32" x="34" y="10" />
      <path className={styles.ink} d="M34 19h32" />
      <g className={styles.bob}>
        <path className={styles.accent} d="M42 78l16 8M58 86l24-14 14-14 2-22" />
        <polygon className={styles.fill} points={hexagon(42, 78, 7)} />
        <polygon className={styles.red} points={hexagon(58, 87, 7)} />
        <polygon className={styles.paper} points={hexagon(82, 72, 8)} />
        <polygon className={styles.paper} points={hexagon(97, 56, 8)} />
        <polygon className={styles.paper} points={hexagon(98, 34, 8)} />
      </g>
    </>
  ),
  // Balance connector: weighing data going straight to the software.
  balance: (
    <>
      <rect className={styles.tint} height="18" rx="4" width="56" x="6" y="90" />
      <path className={styles.ink} d="M14 90V44h40v46M34 90v-9" />
      <path className={styles.ink} d="M22 81h24" />
      <path className={styles.fill} d="M27 81l3-11h8l3 11z" />
      <circle className={styles.red} cx="34" cy="65" r="3.6" />
      <path className={styles.accent} d="M14 99h12" />
      <path className={styles.dots} d="M34 34C40 10 78 6 91 34" />
      <rect className={styles.paper} height="32" rx="3" width="42" x="70" y="42" />
      <path className={styles.ink} d="M91 74v14M80 88h22" />
      <path className={styles.accent} d="M76 66h5l4-12 5 12h4l3-7 3 7h6" />
    </>
  ),
  // N-glycan on a peptide: squares, circles and diamonds as chemists draw them.
  glycan: (
    <>
      <path className={styles.ink} d="M12 104l16 7 16-7 16 7 16-7 16 7 16-7" />
      <path className={styles.accent} d="M60 104V62L42 48 34 34 28 22M60 62l18-14 8-14 6-12" />
      {[12, 28, 44, 76, 92, 108].map((x, i) => (
        <circle className={styles.paper} cx={x} cy={[104, 111, 104, 104, 111, 104][i]} key={x} r="5" />
      ))}
      <circle className={styles.tint} cx="60" cy="109" r="6.5" />
      <rect className={styles.fill} height="11" width="11" x="54.5" y="87" />
      <rect className={styles.fill} height="11" width="11" x="54.5" y="71" />
      <circle className={styles.paper} cx="60" cy="60" r="6.5" />
      <g className={styles.swayLeft}>
        <circle className={styles.paper} cx="43" cy="49" r="6.5" />
        <rect className={styles.fill} height="11" width="11" x="29" y="30" />
        <polygon className={styles.red} points="27,9 34,17 27,25 20,17" />
      </g>
      <g className={styles.swayRight}>
        <circle className={styles.paper} cx="77" cy="49" r="6.5" />
        <rect className={styles.fill} height="11" width="11" x="80" y="30" />
        <polygon className={styles.red} points="93,9 100,17 93,25 86,17" />
      </g>
    </>
  ),
  // DRIFTS: infrared beam down to a powder and back up to the detector.
  drifts: (
    <>
      <path className={styles.ink} d="M12 30q17-9 34 0M74 30q17-9 34 0" />
      <path className={styles.faint} d="M17 22l3-6M27 20l1-6M37 21l3-6M81 21l3-6M91 20l1-6M101 22l3-6" />
      <path className={styles.redFlow} d="M4 54L29 27l31 50" />
      <path className={styles.flow} d="M60 77l31-50 25 27" />
      <path className={styles.accent} d="M60 72V58M53 73l-5-11M67 73l5-11" />
      <path className={styles.faint} d="M30 86a30 30 0 0 1 60 0" />
      <path className={styles.fill} d="M43 86q17-16 34 0z" />
      <path className={styles.ink} d="M40 86h40v6q0 8-8 8H48q-8 0-8-8zM22 86h18M80 86h18M60 100v10M46 110h28" />
      <circle className={styles.red} cx="60" cy="79" r="3.4" />
    </>
  ),
  // Atomic force microscope: tip over a surface of atoms.
  afm: (
    <>
      <path className={styles.redFlow} d="M98 6L74 46 50 10" />
      <rect className={styles.paper} height="12" rx="2" width="18" x="40" y="2" />
      <path className={styles.ink} d="M49 2v12" />
      <g className={styles.bob}>
        <path className={styles.tint} d="M4 28l28 3 2 14-30-3z" />
        <path className={styles.ink} d="M33 35l46 11M33 42l44 10" />
        <path className={styles.red} d="M67 50l13 3-8 13z" />
      </g>
      {[[8, 100], [24, 97], [40, 91], [56, 84], [72, 79], [88, 85], [104, 95]].map(([x, y]) => (
        <circle className={styles.fillSoft} cx={x} cy={y} key={x} r="8" />
      ))}
      <path className={styles.ink} d="M2 113h116" />
    </>
  ),
  // Automated sample preparation: gantry over a row of vials.
  robot: (
    <>
      <path className={styles.ink} d="M8 108V14h104v94M8 24h104" />
      {[14, 34, 54, 74, 94].map((x, i) => (
        <g key={x}>
          <path className={i === 2 ? styles.red : styles.fill} d={`M${x} 90h12v11q0 4-4 4h-4q-4 0-4-4z`} />
          <path className={styles.ink} d={`M${x} 76v25q0 4 4 4h4q4 0 4-4V76`} />
        </g>
      ))}
      <path className={styles.faint} d="M8 84h104" />
      <g className={styles.travel}>
        <rect className={styles.tint} height="18" rx="3" width="26" x="47" y="10" />
        <path className={styles.ink} d="M60 28v18M54 46h12v8H54zM60 54v12" />
      </g>
      <path className={styles.ink} d="M2 110h116" />
    </>
  ),
  // Moisture analyser: halogen heater, sample pan, vapour.
  moisture: (
    <>
      <path className={styles.tint} d="M14 34Q48-2 82 34z" />
      <path className={styles.redLine} d="M28 30q20-14 40 0" />
      <path className={styles.ink} d="M92 88V34H82" />
      <path className={styles.rise} d="M34 66q-6-7 0-13t0-13" />
      <path className={styles.rise} d="M48 66q-6-7 0-13t0-13" style={{ "--d": "-0.7s" }} />
      <path className={styles.rise} d="M62 66q-6-7 0-13t0-13" style={{ "--d": "-1.3s" }} />
      <path className={styles.fill} d="M30 77q18-14 36 0z" />
      <path className={styles.ink} d="M20 77h56M48 77v11" />
      <rect className={styles.paper} height="24" rx="4" width="104" x="8" y="88" />
      <path className={styles.accent} d="M64 94q6 11 34 11" />
      <circle className={styles.red} cx="98" cy="105" r="2.6" />
      <path className={styles.ink} d="M18 100h18" />
    </>
  ),
  // RNA, DNA and plasmids.
  helix: (
    <>
      {Array.from({ length: 11 }, (_, i) => i * 3 + 1).map((i) => {
        const x = n(10 + i * 3.03);
        const y = 22 * Math.sin(i * 0.38);
        return <path className={i === 16 ? styles.redLine : styles.accent} d={`M${x} ${n(60 + y)}V${n(60 - y)}`} key={i} />;
      })}
      <path className={styles.ink} d={wave(0)} />
      <path className={styles.ink} d={wave(Math.PI)} />
      <path className={styles.flow} d="M14 98h92" />
      <path className={styles.faint} d="M14 22h92" />
      {[26, 46, 66, 86].map((x) => (
        <path className={styles.ink} d={`M${x} 18v8`} key={x} />
      ))}
      <circle className={styles.red} cx="58.5" cy="98" r="4" />
    </>
  ),
  // AAV capsid with its genome inside.
  capsid: (
    <>
      <polygon className={styles.tint} points={hexagon(60, 60, 48)} />
      <polygon className={styles.paper} points={[90, 210, 330].map((a) => around(60, 60, 27, a).join(",")).join(" ")} />
      {[90, 210, 330].flatMap((a) => [a - 60, a, a + 60].map((b) => {
        const [x1, y1] = around(60, 60, 27, a);
        const [x2, y2] = around(60, 60, 48, b);
        return <path className={styles.ink} d={`M${x1} ${y1}L${x2} ${y2}`} key={`${a}-${b}`} />;
      }))}
      <path className={styles.flow} d="M48 54q6-9 12 0t12 0M52 64q4-6 8 0t8 0" />
      <circle className={styles.red} cx="60" cy="74" r="3.4" />
    </>
  ),
  // Lipid nanoparticle: shell of lipids around its cargo.
  lnp: (
    <>
      <g className={styles.turn}>
        {Array.from({ length: 16 }, (_, i) => i * 22.5).map((a) => {
          const [cx, cy] = around(60, 60, 46, a);
          const [x1, y1] = around(60, 60, 41, a);
          const [x2, y2] = around(60, 60, 29, a);
          return (
            <g key={a}>
              <path className={styles.ink} d={`M${x1} ${y1}L${x2} ${y2}`} />
              <circle className={styles.fill} cx={cx} cy={cy} r="5" />
            </g>
          );
        })}
      </g>
      <path className={styles.accent} d="M44 54q5-9 10 0t10 0 10 0M46 68q5-9 10 0t10 0 8-2" />
      <circle className={styles.red} cx="60" cy="61" r="3.6" />
    </>
  ),
  // DMPK: concentration in blood against time.
  dmpk: (
    <>
      <path className={styles.fillSoft} d="M18 102C28 38 36 28 46 30c16 4 20 58 62 66v6z" />
      <path className={styles.ink} d="M18 12v90h94" />
      <path className={styles.accent} d="M18 102C28 38 36 28 46 30c16 4 20 58 62 66" />
      <path className={styles.faint} d="M45 34v68M18 30h20" />
      {[[27, 62], [60, 52], [74, 77], [92, 91]].map(([x, y]) => (
        <circle className={styles.paper} cx={x} cy={y} key={x} r="4" />
      ))}
      <circle className={styles.red} cx="45" cy="30" r="4.6" />
      <g className={styles.bob}>
        <rect className={styles.paper} height="16" rx="8" transform="rotate(-32 92 30)" width="38" x="73" y="22" />
        <path className={styles.fill} d="M81 22h11v16H81a8 8 0 0 1 0-16z" transform="rotate(-32 92 30)" />
      </g>
    </>
  ),
  // Sample vials checked under a lens.
  vial: (
    <>
      <path className={styles.fill} d="M16 78h26v22q0 6-6 6H22q-6 0-6-6z" />
      <path className={styles.ink} d="M22 28v8q-6 3-6 9v55q0 6 6 6h14q6 0 6-6V45q0-6-6-9v-8" />
      <rect className={styles.tint} height="14" rx="3" width="22" x="18" y="14" />
      <path className={styles.ink} d="M16 58h26" />
      <circle className={styles.paper} cx="78" cy="58" r="26" />
      <path className={styles.ink} d="M97 77l17 19" />
      <path className={styles.accent} d="M60 58q9-9 18 0t18 0" />
      <path className={styles.tick} d="M67 60l8 8 15-18" />
    </>
  ),
  // Audit trail, certificates and root cause.
  audit: (
    <>
      <path className={styles.paper} d="M18 8h46l20 20v82H18z" />
      <path className={styles.tint} d="M64 8v20h20z" />
      {[46, 62, 78].map((y) => (
        <g key={y}>
          <path className={styles.accent} d={`M27 ${y}l4 4 7-8`} />
          <path className={styles.ink} d={`M46 ${y}h${y === 62 ? 22 : 28}`} />
        </g>
      ))}
      <path className={styles.ink} d="M27 26h24" />
      <circle className={styles.fill} cx="86" cy="88" r="19" />
      <circle className={styles.paper} cx="86" cy="88" r="12" />
      <path className={styles.tick} d="M80 88l5 5 8-10" />
    </>
  ),
  // Mass spectrum.
  spectrum: (
    <>
      <path className={styles.ink} d="M12 10v94h100" />
      {[[22, 20], [33, 38], [44, 58], [54, 26], [78, 44], [89, 62], [100, 22]].map(([x, h], i) => (
        <path className={styles.grow} d={`M${x} 104V${104 - h}`} key={x} style={{ "--d": `${i * -0.35}s` }} />
      ))}
      <path className={styles.redLine} d="M66 104V20" />
      <circle className={styles.red} cx="66" cy="16" r="4.4" />
      <path className={styles.faint} d="M44 38h22M66 38h23" />
      <path className={styles.ink} d="M22 104v5M44 104v5M66 104v5M89 104v5" />
    </>
  ),
  // Liquid chromatography: column on top, peaks below.
  chromatogram: (
    <>
      <rect className={styles.tint} height="16" rx="3" width="72" x="24" y="12" />
      <path className={styles.ink} d="M36 12v16M84 12v16M4 20h20M96 20h20" />
      <path className={styles.flow} d="M42 20h36" />
      <path className={styles.fillSoft} d="M12 102c12 0 12-50 20-50s8 50 20 50 8-32 14-32 6 32 14 32z" />
      <path className={styles.accent} d="M12 102c12 0 12-50 20-50s8 50 20 50 8-32 14-32 6 32 14 32" />
      <path className={styles.red} d="M80 102c5 0 5-20 9-20s4 20 9 20z" />
      <path className={styles.ink} d="M10 42v62h102" />
    </>
  ),
};

export default function WebinarTopicIcon({ kind }) {
  return (
    <svg aria-hidden="true" className={styles.icon} focusable="false" viewBox="0 0 120 120">
      {DRAWINGS[kind] ?? DRAWINGS.chromatogram}
    </svg>
  );
}
