// JCBTech — Direction A: topical SVG motifs for service-page spotlights.
// Each label below maps to a hand-drawn schematic-style SVG.
// Auto-replaces every .img-placeholder whose text matches a key.

(function () {
  const c = { a: '#3b82f6', b: '#60a5fa', bg: '#0b0e13', ink: '#e6ebf2', dim: '#aab3c2', mute: '#6d7689' };
  const FONT = `font-family="JetBrains Mono, monospace" letter-spacing="1"`;

  const MOTIFS = {

    // ──────────────────── DESIGN ────────────────────
    'sdlc · process diagram': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="300" cy="200" r="140" stroke="${c.a}" stroke-width="1" opacity="0.35" stroke-dasharray="4 4"/>
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="260" y="42" width="80" height="48" rx="3"/>
    <rect x="448" y="176" width="84" height="48" rx="3"/>
    <rect x="260" y="310" width="80" height="48" rx="3"/>
    <rect x="68" y="176" width="84" height="48" rx="3"/>
  </g>
  <g stroke="${c.a}" stroke-width="1.2" fill="none" opacity="0.55" stroke-linecap="round">
    <path d="M340 78 Q420 90 458 175"/>
    <path d="M450 224 Q420 300 340 320"/>
    <path d="M260 322 Q170 300 150 224"/>
    <path d="M152 175 Q170 90 260 78"/>
  </g>
  <g fill="${c.a}" opacity="0.85">
    <polygon points="458,175 451,168 463,167"/>
    <polygon points="340,320 333,313 333,323"/>
    <polygon points="150,224 144,231 155,232"/>
    <polygon points="260,78 267,84 267,73"/>
  </g>
  <circle cx="300" cy="200" r="6" fill="${c.a}"/>
  <circle cx="300" cy="200" r="14" stroke="${c.a}" stroke-width="1" opacity="0.4" fill="none"/>
  <g ${FONT} font-size="10" fill="${c.ink}" text-anchor="middle" font-weight="600">
    <text x="300" y="71">ANALYSE</text>
    <text x="490" y="205">DESIGN</text>
    <text x="300" y="339">BUILD</text>
    <text x="110" y="205">TEST</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="266" y="58">01</text><text x="454" y="193">02</text>
    <text x="266" y="326">03</text><text x="74" y="193">04</text>
  </g>
</svg>`,

    'hazop · fmea · electrical': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Risk matrix -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.35">
    <line x1="80" y1="60" x2="80" y2="340"/>
    <line x1="80" y1="340" x2="520" y2="340"/>
    ${[1,2,3,4].map(i => `<line x1="${80+i*88}" y1="60" x2="${80+i*88}" y2="340" stroke-dasharray="2 4"/>`).join('')}
    ${[1,2,3].map(i => `<line x1="80" y1="${60+i*70}" x2="520" y2="${60+i*70}" stroke-dasharray="2 4"/>`).join('')}
  </g>
  <!-- Severity x Likelihood color zones -->
  <g opacity="0.18">
    <rect x="344" y="60" width="176" height="70" fill="${c.a}"/>
    <rect x="256" y="130" width="264" height="70" fill="${c.a}"/>
    <rect x="168" y="200" width="352" height="70" fill="${c.a}" opacity="0.6"/>
  </g>
  <!-- Risk nodes -->
  <g>
    <circle cx="190" cy="280" r="6" fill="${c.b}"/>
    <circle cx="280" cy="210" r="6" fill="${c.b}"/>
    <circle cx="370" cy="170" r="8" fill="${c.a}"/>
    <circle cx="430" cy="100" r="9" fill="${c.a}"/>
    <circle cx="500" cy="80" r="7" fill="${c.b}"/>
    <circle cx="240" cy="305" r="5" fill="${c.b}"/>
  </g>
  <!-- Axis labels -->
  <g ${FONT} font-size="9" fill="${c.dim}">
    <text x="80" y="50">SEVERITY ↑</text>
    <text x="430" y="358">LIKELIHOOD →</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="60" y="82">CAT</text>
    <text x="60" y="152">MAJ</text>
    <text x="60" y="222">MIN</text>
    <text x="60" y="292">LOW</text>
    <text x="80" y="358">RARE</text>
    <text x="170" y="358">UNLIK</text>
    <text x="260" y="358">POSS</text>
    <text x="345" y="358">LIKELY</text>
    <text x="438" y="358">FREQ</text>
  </g>
  <!-- Legend -->
  <g ${FONT} font-size="9" fill="${c.ink}">
    <rect x="78" y="370" width="10" height="10" fill="${c.a}" opacity="0.7"/>
    <text x="94" y="379">HAZOP</text>
    <rect x="148" y="370" width="10" height="10" fill="${c.b}"/>
    <text x="164" y="379">FMEA</text>
  </g>
</svg>`,

    'iec 61131-3 · documentation': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Document stack -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.4" fill="${c.bg}">
    <rect x="60" y="40" width="180" height="220" rx="2"/>
    <rect x="70" y="50" width="180" height="220" rx="2"/>
    <rect x="80" y="60" width="180" height="220" rx="2" stroke="${c.b}" opacity="0.95"/>
  </g>
  <!-- "Code" lines -->
  <g stroke="${c.b}" stroke-width="1" opacity="0.65" stroke-linecap="round">
    <line x1="100" y1="90" x2="180" y2="90"/>
    <line x1="100" y1="105" x2="220" y2="105"/>
    <line x1="115" y1="120" x2="200" y2="120"/>
    <line x1="115" y1="135" x2="240" y2="135"/>
    <line x1="100" y1="150" x2="170" y2="150"/>
    <line x1="100" y1="180" x2="225" y2="180"/>
    <line x1="115" y1="195" x2="195" y2="195"/>
    <line x1="115" y1="210" x2="235" y2="210"/>
    <line x1="100" y1="240" x2="210" y2="240"/>
  </g>
  <!-- IEC stamp seal -->
  <g transform="translate(420 180)">
    <circle r="74" stroke="${c.a}" stroke-width="1.2" opacity="0.4" fill="none"/>
    <circle r="60" stroke="${c.b}" stroke-width="1.4" opacity="0.85" fill="${c.bg}"/>
    <circle r="48" stroke="${c.a}" stroke-width="0.8" opacity="0.4" fill="none" stroke-dasharray="3 3"/>
    <text ${FONT} font-size="20" fill="${c.ink}" text-anchor="middle" font-weight="700" y="2">61131</text>
    <text ${FONT} font-size="9" fill="${c.b}" text-anchor="middle" y="22">CERTIFIED</text>
    <text ${FONT} font-size="8" fill="${c.mute}" text-anchor="middle" y="-30">— IEC —</text>
  </g>
  <!-- Connector -->
  <path d="M268 170 L346 170" stroke="${c.a}" stroke-width="1" opacity="0.5" stroke-dasharray="4 4"/>
  <polygon points="346,170 340,166 340,174" fill="${c.a}" opacity="0.8"/>
  <g ${FONT} font-size="9" fill="${c.dim}">
    <text x="80" y="32">PROGRAM.ST</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="80" y="295">001  // documented</text>
  </g>
</svg>`,

    // ──────────────────── DEVELOPMENT ────────────────────
    'sdlc · iteration · validation': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Iterative spiral -->
  <path d="M300 200 m-20,0 a20,20 0 1,1 40,0 a40,40 0 1,1 -80,0 a60,60 0 1,1 120,0 a80,80 0 1,1 -160,0 a100,100 0 1,1 200,0"
        stroke="${c.a}" stroke-width="1" opacity="0.45" fill="none"/>
  <!-- Sprint markers -->
  <g fill="${c.b}">
    <circle cx="320" cy="200" r="4"/>
    <circle cx="260" cy="200" r="4"/>
    <circle cx="360" cy="200" r="5"/>
    <circle cx="220" cy="200" r="5"/>
    <circle cx="400" cy="200" r="5"/>
    <circle cx="180" cy="200" r="6"/>
  </g>
  <!-- Sprint labels -->
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="316" y="218">S1</text>
    <text x="256" y="218">S2</text>
    <text x="356" y="218">S3</text>
    <text x="216" y="218">S4</text>
    <text x="396" y="218">S5</text>
    <text x="174" y="218">S6</text>
  </g>
  <!-- Outer validation arrow -->
  <path d="M180 200 L120 200" stroke="${c.b}" stroke-width="1.4" opacity="0.85" stroke-linecap="round"/>
  <polygon points="118,200 126,196 126,204" fill="${c.b}"/>
  <!-- Stages legend -->
  <g stroke="${c.b}" stroke-width="1" fill="none" opacity="0.85">
    <rect x="60" y="60" width="92" height="28" rx="2"/>
    <rect x="60" y="98" width="92" height="28" rx="2"/>
    <rect x="60" y="136" width="92" height="28" rx="2"/>
    <rect x="60" y="174" width="92" height="28" rx="2"/>
  </g>
  <g ${FONT} font-size="9" fill="${c.ink}" font-weight="600">
    <text x="74" y="79">ANALYSE</text>
    <text x="74" y="117">DESIGN</text>
    <text x="74" y="155">SIMULATE</text>
    <text x="74" y="193">VALIDATE</text>
  </g>
  <g ${FONT} font-size="9" fill="${c.dim}">
    <text x="430" y="330">ITERATE → RELEASE</text>
  </g>
</svg>`,

    'model-based · HIL · prototyping': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- MODEL block -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="60" y="120" width="160" height="160" rx="3"/>
  </g>
  <!-- inside MODEL: math nodes -->
  <g stroke="${c.a}" stroke-width="1" fill="none" opacity="0.7">
    <circle cx="100" cy="160" r="10"/>
    <circle cx="180" cy="160" r="10"/>
    <circle cx="140" cy="220" r="10"/>
    <line x1="110" y1="160" x2="170" y2="160"/>
    <line x1="105" y1="170" x2="135" y2="212"/>
    <line x1="175" y1="170" x2="145" y2="212"/>
  </g>
  <g ${FONT} font-size="9" fill="${c.ink}" font-weight="600">
    <text x="74" y="108">MODEL</text>
  </g>
  <!-- HW block -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="380" y="120" width="160" height="160" rx="3"/>
  </g>
  <!-- inside HW: PLC pins -->
  <g stroke="${c.a}" stroke-width="1" fill="none" opacity="0.7">
    <rect x="408" y="148" width="104" height="56"/>
    <rect x="420" y="160" width="20" height="32"/>
    <rect x="446" y="160" width="20" height="32"/>
    <rect x="472" y="160" width="20" height="32"/>
    <line x1="408" y1="220" x2="512" y2="220"/>
    <line x1="408" y1="234" x2="512" y2="234"/>
    <line x1="408" y1="248" x2="512" y2="248"/>
  </g>
  <g ${FONT} font-size="9" fill="${c.ink}" font-weight="600">
    <text x="394" y="108">HARDWARE</text>
  </g>
  <!-- Bi-dir signal -->
  <g stroke="${c.a}" stroke-width="1.2" opacity="0.7">
    <path d="M220 180 L380 180" stroke-linecap="round"/>
    <path d="M380 220 L220 220" stroke-linecap="round"/>
  </g>
  <polygon points="380,180 372,176 372,184" fill="${c.a}"/>
  <polygon points="220,220 228,216 228,224" fill="${c.a}"/>
  <g ${FONT} font-size="8" fill="${c.dim}" text-anchor="middle">
    <text x="300" y="174">SIGNALS</text>
    <text x="300" y="238">FEEDBACK</text>
  </g>
  <g ${FONT} font-size="10" fill="${c.b}" text-anchor="middle">
    <text x="300" y="80">HIL ◇ HARDWARE-IN-THE-LOOP</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="60" y="320">model.simulink</text>
    <text x="380" y="320">plc · drive · sensor</text>
  </g>
</svg>`,

    'llm · sd-card deployment': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Chip -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="180" y="100" width="180" height="180" rx="6"/>
  </g>
  <!-- chip pins -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.55">
    ${[0,1,2,3,4,5].map(i => `<line x1="${190+i*30}" y1="100" x2="${190+i*30}" y2="90"/>`).join('')}
    ${[0,1,2,3,4,5].map(i => `<line x1="${190+i*30}" y1="280" x2="${190+i*30}" y2="290"/>`).join('')}
    ${[0,1,2,3,4].map(i => `<line x1="180" y1="${112+i*36}" x2="170" y2="${112+i*36}"/>`).join('')}
    ${[0,1,2,3,4].map(i => `<line x1="360" y1="${112+i*36}" x2="370" y2="${112+i*36}"/>`).join('')}
  </g>
  <!-- Neural net pattern inside chip -->
  <g fill="${c.b}">
    <circle cx="220" cy="160" r="3"/><circle cx="220" cy="220" r="3"/>
    <circle cx="270" cy="140" r="3"/><circle cx="270" cy="190" r="3"/><circle cx="270" cy="240" r="3"/>
    <circle cx="320" cy="160" r="3"/><circle cx="320" cy="220" r="3"/>
  </g>
  <g stroke="${c.a}" stroke-width="0.6" opacity="0.5">
    <line x1="220" y1="160" x2="270" y2="140"/><line x1="220" y1="160" x2="270" y2="190"/><line x1="220" y1="160" x2="270" y2="240"/>
    <line x1="220" y1="220" x2="270" y2="140"/><line x1="220" y1="220" x2="270" y2="190"/><line x1="220" y1="220" x2="270" y2="240"/>
    <line x1="270" y1="140" x2="320" y2="160"/><line x1="270" y1="140" x2="320" y2="220"/>
    <line x1="270" y1="190" x2="320" y2="160"/><line x1="270" y1="190" x2="320" y2="220"/>
    <line x1="270" y1="240" x2="320" y2="160"/><line x1="270" y1="240" x2="320" y2="220"/>
  </g>
  <text x="270" y="200" ${FONT} font-size="14" fill="${c.ink}" text-anchor="middle" font-weight="700">LLM</text>
  <!-- SD Card outline at right -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <path d="M440 110 L515 110 L530 125 L530 280 L440 280 Z"/>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.7">
    <line x1="450" y1="130" x2="460" y2="130"/><line x1="467" y1="130" x2="477" y2="130"/>
    <line x1="484" y1="130" x2="494" y2="130"/><line x1="501" y1="130" x2="511" y2="130"/>
  </g>
  <text x="485" y="220" ${FONT} font-size="11" fill="${c.dim}" text-anchor="middle" font-weight="600">SD</text>
  <!-- Arrow chip -> SD -->
  <path d="M362 190 L438 190" stroke="${c.a}" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>
  <polygon points="438,190 432,186 432,194" fill="${c.a}"/>
  <g ${FONT} font-size="9" fill="${c.dim}" text-anchor="middle">
    <text x="400" y="180">DEPLOY</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="180" y="320">LOCAL ◇ PRIVATE ◇ OFFLINE</text>
  </g>
</svg>`,

    // ──────────────────── PROGRAMMING ────────────────────
    'plc · ladder logic': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Rails -->
  <g stroke="${c.a}" stroke-width="1.5" opacity="0.6">
    <line x1="60" y1="50" x2="60" y2="370"/>
    <line x1="540" y1="50" x2="540" y2="370"/>
  </g>
  <!-- Rungs -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.45">
    <line x1="60" y1="100" x2="540" y2="100"/>
    <line x1="60" y1="170" x2="540" y2="170"/>
    <line x1="60" y1="240" x2="540" y2="240"/>
    <line x1="60" y1="310" x2="540" y2="310"/>
  </g>
  <!-- Contacts and coils -->
  <g stroke="${c.b}" stroke-width="1.6" fill="none" opacity="0.95" stroke-linecap="round">
    <!-- rung 1: two contacts → coil -->
    <line x1="160" y1="90" x2="160" y2="110"/><line x1="178" y1="90" x2="178" y2="110"/>
    <line x1="290" y1="90" x2="290" y2="110"/><line x1="308" y1="90" x2="308" y2="110"/>
    <circle cx="460" cy="100" r="11"/>
    <!-- rung 2: NC contact + coil -->
    <line x1="170" y1="160" x2="170" y2="180"/><line x1="188" y1="160" x2="188" y2="180"/>
    <line x1="170" y1="160" x2="188" y2="180" stroke-width="1"/>
    <circle cx="460" cy="170" r="11"/>
    <!-- rung 3: parallel branch -->
    <line x1="180" y1="230" x2="180" y2="250"/><line x1="198" y1="230" x2="198" y2="250"/>
    <line x1="320" y1="230" x2="320" y2="250"/><line x1="338" y1="230" x2="338" y2="250"/>
    <circle cx="460" cy="240" r="11"/>
    <!-- rung 4 -->
    <line x1="200" y1="300" x2="200" y2="320"/><line x1="218" y1="300" x2="218" y2="320"/>
    <circle cx="460" cy="310" r="11"/>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="70" y="44">L+</text>
    <text x="525" y="44">N</text>
    <text x="44" y="103">001</text>
    <text x="44" y="173">002</text>
    <text x="44" y="243">003</text>
    <text x="44" y="313">004</text>
    <text x="480" y="103">Y1</text>
    <text x="480" y="173">Y2</text>
    <text x="480" y="243">Y3</text>
    <text x="480" y="313">Y4</text>
  </g>
  <g ${FONT} font-size="7" fill="${c.dim}">
    <text x="148" y="84">I0.0</text><text x="278" y="84">I0.1</text>
    <text x="160" y="160">I0.2</text><text x="178" y="224">I1.0</text>
    <text x="310" y="224">I1.1</text><text x="190" y="294">I1.2</text>
  </g>
</svg>`,

    'multi-vendor · cross-platform': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Central IEC hub -->
  <circle cx="300" cy="200" r="60" stroke="${c.a}" stroke-width="1.4" fill="${c.bg}" opacity="0.95"/>
  <circle cx="300" cy="200" r="50" stroke="${c.a}" stroke-width="0.6" fill="none" opacity="0.3" stroke-dasharray="2 3"/>
  <text x="300" y="195" ${FONT} font-size="11" fill="${c.ink}" text-anchor="middle" font-weight="700">IEC</text>
  <text x="300" y="212" ${FONT} font-size="9" fill="${c.b}" text-anchor="middle">61131-3</text>
  <!-- Vendor nodes around -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="60" y="70" width="100" height="42" rx="3"/>
    <rect x="440" y="70" width="100" height="42" rx="3"/>
    <rect x="60" y="288" width="100" height="42" rx="3"/>
    <rect x="440" y="288" width="100" height="42" rx="3"/>
    <rect x="250" y="40" width="100" height="42" rx="3"/>
    <rect x="250" y="318" width="100" height="42" rx="3"/>
  </g>
  <g ${FONT} font-size="10" fill="${c.ink}" font-weight="600" text-anchor="middle">
    <text x="110" y="96">SIEMENS</text>
    <text x="490" y="96">ROCKWELL</text>
    <text x="110" y="314">MITSUBISHI</text>
    <text x="490" y="314">SCHNEIDER</text>
    <text x="300" y="66">BECKHOFF</text>
    <text x="300" y="344">ABB</text>
  </g>
  <!-- Lines from each vendor to hub -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.55" stroke-dasharray="3 3">
    <line x1="160" y1="91" x2="245" y2="170"/>
    <line x1="440" y1="91" x2="355" y2="170"/>
    <line x1="160" y1="309" x2="245" y2="230"/>
    <line x1="440" y1="309" x2="355" y2="230"/>
    <line x1="300" y1="82" x2="300" y2="140"/>
    <line x1="300" y1="318" x2="300" y2="260"/>
  </g>
</svg>`,

    'manufacturing · production lines': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Conveyor base -->
  <g stroke="${c.a}" stroke-width="1.4" opacity="0.6" fill="none">
    <line x1="40" y1="240" x2="560" y2="240"/>
    <line x1="40" y1="270" x2="560" y2="270"/>
  </g>
  <!-- Belt rollers -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.5" fill="${c.bg}">
    ${[40,140,240,340,440,560].map(x => `<circle cx="${x}" cy="255" r="10"/>`).join('')}
  </g>
  <!-- Stations -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="80" y="120" width="90" height="90" rx="2"/>
    <rect x="220" y="120" width="90" height="90" rx="2"/>
    <rect x="360" y="120" width="90" height="90" rx="2"/>
  </g>
  <!-- Station internals -->
  <g stroke="${c.a}" stroke-width="1" fill="none" opacity="0.7">
    <!-- robot arm shape stn 1 -->
    <line x1="125" y1="200" x2="125" y2="160" stroke-width="1.4"/>
    <line x1="125" y1="160" x2="155" y2="140" stroke-width="1.4"/>
    <circle cx="155" cy="140" r="4"/>
    <!-- gear stn 2 -->
    <circle cx="265" cy="165" r="20"/>
    <circle cx="265" cy="165" r="6"/>
    ${[0,60,120,180,240,300].map(d => `<line x1="${265+Math.cos(d*Math.PI/180)*20}" y1="${165+Math.sin(d*Math.PI/180)*20}" x2="${265+Math.cos(d*Math.PI/180)*26}" y2="${165+Math.sin(d*Math.PI/180)*26}" stroke-width="1.4"/>`).join('')}
    <!-- inspect stn 3 - lens -->
    <circle cx="395" cy="160" r="12" stroke-width="1.4"/>
    <line x1="405" y1="172" x2="420" y2="190" stroke-width="1.4"/>
  </g>
  <!-- Products on belt -->
  <g stroke="${c.b}" stroke-width="1.2" fill="${c.bg}" opacity="0.95">
    <rect x="490" y="230" width="20" height="20"/>
    <rect x="520" y="230" width="20" height="20"/>
  </g>
  <!-- Arrow direction -->
  <path d="M540 200 L575 200" stroke="${c.b}" stroke-width="1.4" stroke-linecap="round"/>
  <polygon points="578,200 568,195 568,205" fill="${c.b}"/>
  <g ${FONT} font-size="9" fill="${c.dim}" text-anchor="middle">
    <text x="125" y="112">PICK</text>
    <text x="265" y="112">ASSEMBLE</text>
    <text x="405" y="112">INSPECT</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="40" y="310">LINE 01 ◇ FMCG ◇ 24/7</text>
  </g>
</svg>`,

    // ──────────────────── COMMISSIONING ────────────────────
    'fat · sat · functional testing': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Test progression -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.45">
    <line x1="60" y1="220" x2="540" y2="220"/>
  </g>
  <!-- Phase boxes -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="60" y="160" width="100" height="120" rx="3"/>
    <rect x="200" y="160" width="100" height="120" rx="3"/>
    <rect x="340" y="160" width="100" height="120" rx="3"/>
  </g>
  <!-- Connectors -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.6" stroke-dasharray="3 3">
    <line x1="160" y1="220" x2="200" y2="220"/>
    <line x1="300" y1="220" x2="340" y2="220"/>
    <line x1="440" y1="220" x2="490" y2="220"/>
  </g>
  <!-- Sign-off circle -->
  <circle cx="510" cy="220" r="28" stroke="${c.b}" stroke-width="1.6" fill="${c.bg}" opacity="0.95"/>
  <path d="M495 220 L506 232 L527 208" stroke="${c.b}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Checks inside boxes -->
  <g stroke="${c.b}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M84 215 L100 232 L138 195"/>
    <path d="M224 215 L240 232 L278 195"/>
    <path d="M364 215 L380 232 L418 195"/>
  </g>
  <!-- Progress dots -->
  <g fill="${c.b}">
    <circle cx="80" cy="262" r="3"/><circle cx="92" cy="262" r="3"/><circle cx="104" cy="262" r="3"/><circle cx="116" cy="262" r="3"/><circle cx="128" cy="262" r="3"/><circle cx="140" cy="262" r="3"/>
    <circle cx="220" cy="262" r="3"/><circle cx="232" cy="262" r="3"/><circle cx="244" cy="262" r="3"/><circle cx="256" cy="262" r="3"/>
    <circle cx="360" cy="262" r="3"/><circle cx="372" cy="262" r="3"/><circle cx="384" cy="262" r="3"/><circle cx="396" cy="262" r="3"/><circle cx="408" cy="262" r="3"/>
  </g>
  <g ${FONT} font-size="10" fill="${c.ink}" font-weight="600" text-anchor="middle">
    <text x="110" y="152">FAT</text>
    <text x="250" y="152">SAT</text>
    <text x="390" y="152">LOAD</text>
    <text x="510" y="180">SIGN-OFF</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.dim}" text-anchor="middle">
    <text x="110" y="298">factory</text>
    <text x="250" y="298">site</text>
    <text x="390" y="298">stress</text>
  </g>
</svg>`,

    'sign-off · documentation': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Document with content -->
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <path d="M120 60 L380 60 L380 340 L120 340 Z"/>
  </g>
  <!-- Doc fold corner -->
  <path d="M360 60 L380 80 L360 80 Z" fill="${c.a}" opacity="0.3"/>
  <!-- Doc lines -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.55" stroke-linecap="round">
    <line x1="140" y1="100" x2="280" y2="100" stroke-width="1.5"/>
    <line x1="140" y1="130" x2="360" y2="130"/>
    <line x1="140" y1="145" x2="340" y2="145"/>
    <line x1="140" y1="160" x2="320" y2="160"/>
    <line x1="140" y1="190" x2="360" y2="190"/>
    <line x1="140" y1="205" x2="280" y2="205"/>
    <line x1="140" y1="220" x2="350" y2="220"/>
    <line x1="140" y1="250" x2="200" y2="250"/>
  </g>
  <!-- Signature line -->
  <line x1="140" y1="290" x2="240" y2="290" stroke="${c.b}" stroke-width="1" opacity="0.7"/>
  <text x="140" y="306" ${FONT} font-size="8" fill="${c.mute}">SIGNATURE</text>
  <!-- Stamp seal overlapping -->
  <g transform="translate(420 280) rotate(-12)">
    <circle r="70" stroke="${c.a}" stroke-width="2" fill="${c.bg}" opacity="0.9"/>
    <circle r="58" stroke="${c.a}" stroke-width="0.8" opacity="0.4" fill="none" stroke-dasharray="3 3"/>
    <text ${FONT} font-size="13" fill="${c.b}" text-anchor="middle" font-weight="700" y="-4">APPROVED</text>
    <text ${FONT} font-size="9" fill="${c.b}" text-anchor="middle" y="14">JCBTECH</text>
    <text ${FONT} font-size="7" fill="${c.b}" text-anchor="middle" y="28">— SIGN-OFF —</text>
  </g>
  <g ${FONT} font-size="9" fill="${c.dim}">
    <text x="120" y="50">HANDOVER.PDF</text>
  </g>
</svg>`,

    'on-site · global delivery': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Globe -->
  <g stroke="${c.a}" stroke-width="1" opacity="0.4" fill="none">
    <ellipse cx="300" cy="200" rx="160" ry="160"/>
    <ellipse cx="300" cy="200" rx="160" ry="60"/>
    <ellipse cx="300" cy="200" rx="120" ry="160"/>
    <ellipse cx="300" cy="200" rx="60" ry="160"/>
    <line x1="140" y1="200" x2="460" y2="200"/>
    <line x1="300" y1="40" x2="300" y2="360"/>
  </g>
  <!-- Project pins (deployment sites) -->
  <g>
    <g transform="translate(248 138)">
      <path d="M0 0 L-7 -14 A8 8 0 1 1 7 -14 Z" fill="${c.b}"/>
      <circle cy="-14" r="3" fill="${c.bg}"/>
    </g>
    <g transform="translate(370 160)">
      <path d="M0 0 L-7 -14 A8 8 0 1 1 7 -14 Z" fill="${c.b}"/>
      <circle cy="-14" r="3" fill="${c.bg}"/>
    </g>
    <g transform="translate(220 250)">
      <path d="M0 0 L-7 -14 A8 8 0 1 1 7 -14 Z" fill="${c.b}"/>
      <circle cy="-14" r="3" fill="${c.bg}"/>
    </g>
    <g transform="translate(380 270)">
      <path d="M0 0 L-7 -14 A8 8 0 1 1 7 -14 Z" fill="${c.b}"/>
      <circle cy="-14" r="3" fill="${c.bg}"/>
    </g>
    <g transform="translate(300 308)">
      <path d="M0 0 L-7 -14 A8 8 0 1 1 7 -14 Z" fill="${c.b}"/>
      <circle cy="-14" r="3" fill="${c.bg}"/>
    </g>
  </g>
  <!-- Curved trajectory lines -->
  <g stroke="${c.a}" stroke-width="1" fill="none" opacity="0.6" stroke-dasharray="2 4">
    <path d="M248 138 Q310 60 370 160"/>
    <path d="M370 160 Q420 240 380 270"/>
    <path d="M220 250 Q260 320 300 308"/>
  </g>
  <g ${FONT} font-size="8" fill="${c.dim}" text-anchor="middle">
    <text x="248" y="160">UK</text>
    <text x="370" y="182">AZ</text>
    <text x="220" y="272">CG</text>
    <text x="382" y="292">MY</text>
    <text x="300" y="330">AU</text>
  </g>
  <g ${FONT} font-size="9" fill="${c.b}" text-anchor="middle">
    <text x="300" y="40">DEPLOYED ◇ 5 CONTINENTS</text>
  </g>
</svg>`,

    // ──────────────────── SERVICE ────────────────────
    'monitoring · remote support': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g stroke="${c.a}" stroke-width="1" opacity="0.3" fill="none">
    <circle cx="300" cy="200" r="160" stroke-dasharray="4 4"/>
    <circle cx="300" cy="200" r="110"/>
  </g>
  <g stroke="${c.b}" stroke-width="1.5" fill="${c.bg}" opacity="0.95">
    <rect x="262" y="160" width="76" height="90" rx="3"/>
    <line x1="262" y1="184" x2="338" y2="184"/>
    <line x1="262" y1="208" x2="338" y2="208"/>
    <line x1="262" y1="232" x2="338" y2="232"/>
  </g>
  <g fill="${c.b}">
    <circle cx="272" cy="172" r="2"/>
    <circle cx="272" cy="196" r="2"/>
    <circle cx="272" cy="220" r="2"/>
  </g>
  <g>
    <circle cx="170" cy="120" r="14" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
    <circle cx="170" cy="120" r="3" fill="${c.b}"/>
    <circle cx="440" cy="130" r="14" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
    <circle cx="440" cy="130" r="3" fill="${c.b}"/>
    <circle cx="160" cy="290" r="14" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
    <circle cx="160" cy="290" r="3" fill="${c.b}"/>
    <circle cx="450" cy="295" r="14" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
    <circle cx="450" cy="295" r="3" fill="${c.b}"/>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.55" stroke-dasharray="3 3">
    <line x1="184" y1="120" x2="270" y2="170"/>
    <line x1="425" y1="130" x2="335" y2="170"/>
    <line x1="174" y1="290" x2="270" y2="240"/>
    <line x1="435" y1="295" x2="335" y2="240"/>
  </g>
  <circle cx="440" cy="130" r="22" stroke="${c.b}" stroke-width="1" fill="none" opacity="0.4"/>
  <circle cx="440" cy="130" r="30" stroke="${c.b}" stroke-width="0.8" fill="none" opacity="0.2"/>
  <g ${FONT} font-size="8" fill="${c.dim}">
    <text x="148" y="100">SITE A</text>
    <text x="420" y="110">SITE B</text>
    <text x="138" y="320">SITE C</text>
    <text x="428" y="325">SITE D</text>
  </g>
  <g ${FONT} font-size="9" fill="${c.ink}" text-anchor="middle" font-weight="600">
    <text x="300" y="282">SCADA</text>
  </g>
</svg>`,

    // ──────────────────── PRODUCTS ────────────────────
    'llm · rag · document retrieval': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g stroke="${c.a}" stroke-width="1" fill="${c.bg}" opacity="0.5">
    <rect x="50" y="100" width="120" height="160" rx="2"/>
    <rect x="60" y="110" width="120" height="160" rx="2"/>
  </g>
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="70" y="120" width="120" height="160" rx="2"/>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.55" stroke-linecap="round">
    <line x1="84" y1="142" x2="170" y2="142"/>
    <line x1="84" y1="158" x2="156" y2="158"/>
    <line x1="84" y1="174" x2="172" y2="174"/>
    <line x1="84" y1="195" x2="148" y2="195"/>
    <line x1="84" y1="211" x2="170" y2="211"/>
    <line x1="84" y1="227" x2="158" y2="227"/>
    <line x1="84" y1="248" x2="164" y2="248"/>
    <line x1="84" y1="264" x2="146" y2="264"/>
  </g>
  <g fill="${c.b}" opacity="0.85">
    <circle cx="240" cy="140" r="2.5"/><circle cx="262" cy="155" r="2.5"/><circle cx="248" cy="178" r="2.5"/>
    <circle cx="280" cy="172" r="2.5"/><circle cx="266" cy="200" r="2.5"/><circle cx="290" cy="195" r="2.5"/>
    <circle cx="244" cy="218" r="2.5"/><circle cx="276" cy="232" r="2.5"/><circle cx="258" cy="250" r="2.5"/>
    <circle cx="294" cy="255" r="2.5"/><circle cx="232" cy="195" r="2.5"/><circle cx="282" cy="138" r="2.5"/>
  </g>
  <g stroke="${c.a}" stroke-width="0.6" opacity="0.4">
    <line x1="240" y1="140" x2="262" y2="155"/>
    <line x1="262" y1="155" x2="280" y2="172"/>
    <line x1="280" y1="172" x2="290" y2="195"/>
    <line x1="266" y1="200" x2="276" y2="232"/>
    <line x1="248" y1="178" x2="266" y2="200"/>
    <line x1="276" y1="232" x2="294" y2="255"/>
    <line x1="244" y1="218" x2="258" y2="250"/>
  </g>
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="360" y="140" width="180" height="120" rx="3"/>
  </g>
  <g fill="${c.b}">
    <circle cx="385" cy="170" r="3"/><circle cx="385" cy="200" r="3"/><circle cx="385" cy="230" r="3"/>
    <circle cx="450" cy="155" r="3"/><circle cx="450" cy="185" r="3"/><circle cx="450" cy="215" r="3"/><circle cx="450" cy="245" r="3"/>
    <circle cx="515" cy="170" r="3"/><circle cx="515" cy="200" r="3"/><circle cx="515" cy="230" r="3"/>
  </g>
  <g stroke="${c.a}" stroke-width="0.6" opacity="0.4">
    <line x1="385" y1="170" x2="450" y2="155"/><line x1="385" y1="170" x2="450" y2="185"/>
    <line x1="385" y1="200" x2="450" y2="185"/><line x1="385" y1="200" x2="450" y2="215"/>
    <line x1="385" y1="230" x2="450" y2="215"/><line x1="385" y1="230" x2="450" y2="245"/>
    <line x1="450" y1="155" x2="515" y2="170"/><line x1="450" y1="185" x2="515" y2="170"/>
    <line x1="450" y1="185" x2="515" y2="200"/><line x1="450" y1="215" x2="515" y2="200"/>
    <line x1="450" y1="215" x2="515" y2="230"/><line x1="450" y1="245" x2="515" y2="230"/>
  </g>
  <text x="450" y="125" ${FONT} font-size="11" fill="${c.ink}" text-anchor="middle" font-weight="700">PHI-3 LLM</text>
  <g stroke="${c.a}" stroke-width="1.2" opacity="0.7" stroke-dasharray="3 3">
    <line x1="190" y1="200" x2="222" y2="200"/>
    <line x1="304" y1="200" x2="358" y2="200"/>
  </g>
  <polygon points="222,200 216,196 216,204" fill="${c.a}"/>
  <polygon points="358,200 352,196 352,204" fill="${c.a}"/>
  <g ${FONT} font-size="9" fill="${c.dim}" text-anchor="middle">
    <text x="130" y="110">PDF · DOCX · XLSX</text>
    <text x="263" y="298">VECTOR DB</text>
    <text x="450" y="298">LOCAL · OFFLINE</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="200" y="195">EMBED</text>
    <text x="320" y="195">QUERY</text>
  </g>
</svg>`,

    'scada · ml · llm · industrial': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="60" y="60" width="480" height="280" rx="4"/>
  </g>
  <line x1="60" y1="86" x2="540" y2="86" stroke="${c.a}" stroke-width="1" opacity="0.4"/>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="74" y="78">PLC MONITOR ◇ LIVE</text>
    <text x="488" y="78" fill="${c.b}">● 1247 TAGS</text>
  </g>
  <g stroke="${c.a}" stroke-width="1" fill="none" opacity="0.7">
    <rect x="84" y="110" width="60" height="100" rx="2"/>
    <line x1="84" y1="155" x2="144" y2="155" stroke-dasharray="2 2"/>
    <path d="M84 175 L66 175 L66 230 L114 230 L114 245"/>
    <circle cx="114" cy="245" r="10"/>
    <line x1="108" y1="245" x2="120" y2="245"/>
    <line x1="114" y1="239" x2="114" y2="251"/>
  </g>
  <g fill="${c.b}" opacity="0.5">
    <rect x="86" y="158" width="56" height="50"/>
  </g>
  <g ${FONT} font-size="8" fill="${c.dim}">
    <text x="148" y="120">T-101</text>
    <text x="148" y="160">L: 72%</text>
    <text x="128" y="265">P-201</text>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.4" fill="none">
    <rect x="200" y="100" width="100" height="60" rx="2"/>
    <rect x="310" y="100" width="100" height="60" rx="2"/>
    <rect x="420" y="100" width="100" height="60" rx="2"/>
  </g>
  <g ${FONT} font-size="7" fill="${c.mute}">
    <text x="210" y="118">FLOW</text>
    <text x="320" y="118">PRESS</text>
    <text x="430" y="118">TEMP</text>
  </g>
  <g ${FONT} font-size="16" fill="${c.ink}" font-weight="700">
    <text x="210" y="148">42.7</text>
    <text x="320" y="148">3.21</text>
    <text x="430" y="148">68.4</text>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.4" fill="none">
    <rect x="200" y="180" width="320" height="80" rx="2"/>
  </g>
  <polyline points="210,235 230,232 250,228 270,225 290,218 310,220 330,212 350,208 370,213 390,205 410,200 430,195 450,200 470,192 490,188 510,184"
            stroke="${c.b}" stroke-width="1.4" fill="none" opacity="0.9"/>
  <circle cx="390" cy="205" r="6" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
  <circle cx="390" cy="205" r="3" fill="${c.b}"/>
  <text x="395" y="195" ${FONT} font-size="7" fill="${c.b}">ML.IF</text>
  <g ${FONT} font-size="7" fill="${c.mute}">
    <text x="210" y="195">TREND · 24H</text>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.4" fill="none">
    <rect x="84" y="280" width="200" height="44" rx="2"/>
    <rect x="300" y="280" width="220" height="44" rx="2"/>
  </g>
  <g ${FONT} font-size="7" fill="${c.mute}">
    <text x="94" y="294">ML HEALTH</text>
    <text x="310" y="294">AI ASSISTANT</text>
  </g>
  <rect x="94" y="302" width="180" height="8" fill="${c.bg}" stroke="${c.a}" stroke-width="0.5" opacity="0.5"/>
  <rect x="94" y="302" width="158" height="8" fill="${c.b}" opacity="0.85"/>
  <text x="278" y="310" ${FONT} font-size="8" fill="${c.b}" text-anchor="end" font-weight="600">88%</text>
  <g stroke="${c.b}" stroke-width="0.8" opacity="0.7" stroke-linecap="round">
    <line x1="310" y1="305" x2="380" y2="305"/>
    <line x1="310" y1="313" x2="440" y2="313"/>
  </g>
</svg>`,

    'ml · esp32 · retrofit · lightweight': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <rect x="220" y="140" width="160" height="120" rx="3"/>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.55">
    ${[0,1,2,3,4,5,6,7].map(i => `<line x1="${235+i*18}" y1="140" x2="${235+i*18}" y2="130"/>`).join('')}
    ${[0,1,2,3,4,5,6,7].map(i => `<line x1="${235+i*18}" y1="260" x2="${235+i*18}" y2="270"/>`).join('')}
    ${[0,1,2,3].map(i => `<line x1="220" y1="${155+i*30}" x2="210" y2="${155+i*30}"/>`).join('')}
    ${[0,1,2,3].map(i => `<line x1="380" y1="${155+i*30}" x2="390" y2="${155+i*30}"/>`).join('')}
  </g>
  <g stroke="${c.b}" stroke-width="1.5" fill="${c.bg}" opacity="0.9">
    <rect x="240" y="148" width="50" height="22"/>
  </g>
  <g stroke="${c.b}" stroke-width="1.2" fill="none" opacity="0.7" stroke-linecap="round">
    <path d="M250 142 Q265 130 280 142"/>
    <path d="M245 135 Q265 115 285 135"/>
    <path d="M240 128 Q265 100 290 128"/>
  </g>
  <rect x="310" y="180" width="50" height="50" stroke="${c.a}" stroke-width="1" fill="${c.bg}" opacity="0.85"/>
  <g fill="${c.b}" opacity="0.7">
    <circle cx="322" cy="195" r="2"/><circle cx="335" cy="195" r="2"/><circle cx="348" cy="195" r="2"/>
    <circle cx="322" cy="208" r="2"/><circle cx="335" cy="208" r="2"/><circle cx="348" cy="208" r="2"/>
    <circle cx="322" cy="221" r="2"/><circle cx="335" cy="221" r="2"/><circle cx="348" cy="221" r="2"/>
  </g>
  <text x="335" y="170" ${FONT} font-size="9" fill="${c.ink}" text-anchor="middle" font-weight="700">ESP32-S3</text>
  <g stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95">
    <circle cx="80" cy="100" r="18"/>
    <circle cx="80" cy="100" r="10" stroke-width="1"/>
    <rect x="62" y="190" width="36" height="14" rx="2"/>
    <line x1="98" y1="197" x2="116" y2="197" stroke-width="1.4"/>
    <rect x="62" y="290" width="36" height="20" rx="1"/>
  </g>
  <g stroke="${c.a}" stroke-width="0.8" opacity="0.6" fill="none">
    <line x1="65" y1="290" x2="70" y2="298"/>
    <line x1="73" y1="288" x2="78" y2="312"/>
    <line x1="83" y1="290" x2="88" y2="298"/>
    <line x1="91" y1="288" x2="95" y2="312"/>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.55" fill="none">
    <path d="M100 100 Q160 100 200 155"/>
    <path d="M116 197 L210 197"/>
    <path d="M100 300 Q160 300 200 245"/>
  </g>
  <g stroke="${c.a}" stroke-width="1" opacity="0.4" fill="none">
    <rect x="450" y="160" width="110" height="80" rx="2"/>
  </g>
  <g ${FONT} font-size="7" fill="${c.mute}">
    <text x="460" y="174">HEALTH</text>
  </g>
  <text x="505" y="208" ${FONT} font-size="22" fill="${c.ink}" text-anchor="middle" font-weight="700">94<tspan font-size="12" fill="${c.b}">%</tspan></text>
  <rect x="460" y="220" width="90" height="6" stroke="${c.a}" stroke-width="0.5" fill="${c.bg}" opacity="0.5"/>
  <rect x="460" y="220" width="85" height="6" fill="${c.b}" opacity="0.85"/>
  <path d="M392 200 L450 200" stroke="${c.a}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
  <polygon points="450,200 444,196 444,204" fill="${c.a}"/>
  <g ${FONT} font-size="8" fill="${c.dim}" text-anchor="middle">
    <text x="80" y="135">CT CLAMP</text>
    <text x="80" y="225">TEMP</text>
    <text x="80" y="332">VIBE</text>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="230" y="290">MODBUS TCP</text>
    <text x="460" y="252">IF + LOF</text>
  </g>
</svg>`,

    'kpis · efficiency': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Dashboard frame -->
  <rect x="50" y="50" width="500" height="300" rx="4" stroke="${c.a}" stroke-width="1" opacity="0.4" fill="${c.bg}"/>
  <line x1="50" y1="86" x2="550" y2="86" stroke="${c.a}" stroke-width="1" opacity="0.3"/>
  <!-- KPI tiles top row -->
  <g stroke="${c.a}" stroke-width="0.8" opacity="0.3" fill="none">
    <line x1="200" y1="86" x2="200" y2="200"/>
    <line x1="380" y1="86" x2="380" y2="200"/>
    <line x1="50" y1="200" x2="550" y2="200"/>
  </g>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="64" y="76">DASHBOARD ◇ JCBTECH</text>
    <text x="64" y="104">UPTIME</text>
    <text x="214" y="104">CYCLES/HR</text>
    <text x="394" y="104">MTBF</text>
  </g>
  <g ${FONT} font-size="22" fill="${c.ink}" font-weight="700">
    <text x="64" y="148">99.8<tspan font-size="14" fill="${c.b}">%</tspan></text>
    <text x="214" y="148">4,210</text>
    <text x="394" y="148">312<tspan font-size="14" fill="${c.b}">h</tspan></text>
  </g>
  <g stroke="${c.b}" stroke-width="1" opacity="0.85" fill="none">
    <!-- sparkline 1 -->
    <polyline points="64,180 80,176 96,172 112,170 128,168 144,165 160,162 176,160"/>
    <!-- sparkline 2 -->
    <polyline points="214,178 234,176 254,172 274,170 294,165 314,170 334,166 354,162"/>
    <!-- sparkline 3 -->
    <polyline points="394,178 414,170 434,172 454,168 474,164 494,160 514,156 530,158"/>
  </g>
  <!-- Bar chart bottom -->
  <g fill="${c.b}" opacity="0.85">
    <rect x="80" y="290" width="22" height="40"/>
    <rect x="110" y="270" width="22" height="60"/>
    <rect x="140" y="250" width="22" height="80"/>
    <rect x="170" y="240" width="22" height="90"/>
    <rect x="200" y="220" width="22" height="110"/>
    <rect x="230" y="230" width="22" height="100"/>
    <rect x="260" y="200" width="22" height="130"/>
    <rect x="290" y="210" width="22" height="120"/>
    <rect x="320" y="180" width="22" height="150"/>
    <rect x="350" y="190" width="22" height="140"/>
    <rect x="380" y="170" width="22" height="160"/>
  </g>
  <line x1="64" y1="330" x2="540" y2="330" stroke="${c.a}" stroke-width="1" opacity="0.4"/>
  <g ${FONT} font-size="8" fill="${c.mute}">
    <text x="64" y="222">THROUGHPUT — LAST 11 SHIFTS</text>
  </g>
</svg>`,

    'nist csf 2.0 · ot-aware · conformance': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- CSF six-function wheel -->
  <circle cx="165" cy="200" r="116" stroke="${c.a}" stroke-width="1" opacity="0.35" stroke-dasharray="4 4"/>
  <circle cx="165" cy="200" r="105" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95"/>
  <circle cx="165" cy="200" r="52" stroke="${c.b}" stroke-width="1.2" fill="${c.bg}" opacity="0.9"/>
  <g stroke="${c.a}" stroke-width="1" opacity="0.55">
    <line x1="165" y1="148" x2="165" y2="95"/><line x1="210" y1="174" x2="256" y2="147"/>
    <line x1="210" y1="226" x2="256" y2="253"/><line x1="165" y1="252" x2="165" y2="305"/>
    <line x1="120" y1="226" x2="74" y2="253"/><line x1="120" y1="174" x2="74" y2="147"/>
  </g>
  <circle cx="165" cy="200" r="40" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95"/>
  <text x="165" y="197" ${FONT} font-size="14" fill="${c.ink}" text-anchor="middle" font-weight="700">CSF</text>
  <text x="165" y="214" ${FONT} font-size="10" fill="${c.b}" text-anchor="middle">2.0</text>
  <g ${FONT} font-size="11" fill="${c.dim}" text-anchor="middle">
    <text x="205" y="135">GV</text><text x="245" y="204">ID</text><text x="205" y="273">PR</text>
    <text x="125" y="273">DE</text><text x="85" y="204">RS</text><text x="125" y="135">RC</text>
  </g>
  <!-- map arrow -->
  <line x1="274" y1="200" x2="342" y2="200" stroke="${c.a}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
  <polygon points="346,200 340,196 340,204" fill="${c.a}"/>
  <text x="308" y="192" ${FONT} font-size="8" fill="${c.mute}" text-anchor="middle">MAP</text>
  <!-- signed report + coverage -->
  <rect x="350" y="112" width="196" height="176" rx="3" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95"/>
  <line x1="350" y1="138" x2="546" y2="138" stroke="${c.a}" stroke-width="1" opacity="0.4"/>
  <g ${FONT} font-size="8" fill="${c.mute}"><text x="362" y="131">CSF REPORT</text><text x="498" y="131" fill="${c.b}">● SIGNED</text></g>
  <g ${FONT} font-size="7" fill="${c.dim}">
    <text x="362" y="158">GV</text><text x="362" y="176">ID</text><text x="362" y="194">PR</text>
    <text x="362" y="212">DE</text><text x="362" y="230">RS</text><text x="362" y="248">RC</text>
  </g>
  <g stroke="${c.a}" stroke-width="0.6" fill="none" opacity="0.4">
    <rect x="388" y="150" width="150" height="9" rx="2"/><rect x="388" y="168" width="150" height="9" rx="2"/>
    <rect x="388" y="186" width="150" height="9" rx="2"/><rect x="388" y="204" width="150" height="9" rx="2"/>
    <rect x="388" y="222" width="150" height="9" rx="2"/><rect x="388" y="240" width="150" height="9" rx="2"/>
  </g>
  <g fill="${c.b}" opacity="0.75">
    <rect x="388" y="150" width="52" height="9" rx="2"/><rect x="388" y="168" width="120" height="9" rx="2"/>
    <rect x="388" y="186" width="98" height="9" rx="2"/><rect x="388" y="204" width="90" height="9" rx="2"/>
    <rect x="388" y="222" width="45" height="9" rx="2"/><rect x="388" y="240" width="68" height="9" rx="2"/>
  </g>
  <text x="362" y="278" ${FONT} font-size="8" fill="${c.dim}">800-53 · ISO · IEC 62443</text>
  <text x="165" y="332" ${FONT} font-size="8" fill="${c.mute}" text-anchor="middle">PASSIVE · OT-AWARE</text>
</svg>`,

    'lidar · zone · fail-safe · plc interlock': `
<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <line x1="40" y1="60" x2="400" y2="60" stroke="${c.a}" stroke-width="1.2" opacity="0.6"/>
  <g stroke="${c.a}" stroke-width="0.8" opacity="0.35">
    ${[0,1,2,3,4,5,6,7,8].map(i => `<line x1="${50+i*40}" y1="60" x2="${42+i*40}" y2="50"/>`).join('')}
  </g>
  <line x1="40" y1="320" x2="400" y2="320" stroke="${c.b}" stroke-width="1.4" opacity="0.8"/>
  <g stroke="${c.a}" stroke-width="0.8" opacity="0.3">
    ${[0,1,2,3,4,5,6,7,8].map(i => `<line x1="${50+i*40}" y1="320" x2="${42+i*40}" y2="330"/>`).join('')}
  </g>
  <g stroke="${c.a}" stroke-width="0.8" opacity="0.4" stroke-dasharray="2 4">
    ${[0,8,16,24,32,40,48,54].map(d => { const t=Math.tan(d*Math.PI/180); const x=120+246*t; const cx=Math.min(x,395); const y=x>395?74+(395-120)/t:320; return `<line x1="120" y1="74" x2="${cx.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')}
  </g>
  <g fill="${c.a}" opacity="0.18">
    <rect x="120" y="296" width="90" height="22"/>
  </g>
  <g fill="${c.b}" opacity="0.22">
    <rect x="210" y="296" width="90" height="22"/>
  </g>
  <g fill="${c.a}" opacity="0.12">
    <rect x="300" y="296" width="95" height="22"/>
  </g>
  <g stroke="${c.a}" stroke-width="0.8" opacity="0.5" stroke-dasharray="3 3">
    <line x1="210" y1="290" x2="210" y2="320"/><line x1="300" y1="290" x2="300" y2="320"/>
  </g>
  <g ${FONT} font-size="8" fill="${c.dim}" text-anchor="middle">
    <text x="165" y="346">NEAR</text><text x="255" y="346" fill="${c.b}">MID</text><text x="347" y="346">FAR</text>
  </g>
  <rect x="236" y="262" width="34" height="58" rx="2" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
  <line x1="120" y1="74" x2="238" y2="264" stroke="${c.b}" stroke-width="1.6" opacity="0.95"/>
  <g fill="${c.b}">
    <circle cx="238" cy="264" r="2.6"/><circle cx="238" cy="278" r="2.2" opacity="0.8"/><circle cx="238" cy="292" r="2.2" opacity="0.7"/>
    <circle cx="238" cy="306" r="2.2" opacity="0.6"/><circle cx="252" cy="263" r="2" opacity="0.7"/>
  </g>
  <rect x="106" y="60" width="28" height="14" rx="2" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}"/>
  <circle cx="120" cy="74" r="4" stroke="${c.b}" stroke-width="1.2" fill="${c.bg}"/>
  <line x1="120" y1="74" x2="120" y2="140" stroke="${c.dim}" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.6"/>
  <path d="M120 122 A48 48 0 0 0 145.4 114.7" stroke="${c.b}" stroke-width="1" fill="none"/>
  <text x="138" y="138" ${FONT} font-size="10" fill="${c.ink}">θ</text>
  <g stroke="${c.dim}" stroke-width="0.8" opacity="0.7">
    <line x1="70" y1="74" x2="70" y2="320"/>
    <line x1="64" y1="74" x2="76" y2="74"/><line x1="64" y1="320" x2="76" y2="320"/>
  </g>
  <text x="58" y="200" ${FONT} font-size="11" fill="${c.ink}" text-anchor="middle" font-style="italic">h</text>
  <text x="120" y="44" ${FONT} font-size="8" fill="${c.dim}" text-anchor="middle">3D LIDAR</text>
  <text x="220" y="378" ${FONT} font-size="10" fill="${c.ink}" text-anchor="middle">d = h · tan θ</text>
  <path d="M404 200 L446 200" stroke="${c.a}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
  <polygon points="450,200 444,196 444,204" fill="${c.a}"/>
  <rect x="452" y="106" width="118" height="188" rx="3" stroke="${c.b}" stroke-width="1.4" fill="${c.bg}" opacity="0.95"/>
  <text x="511" y="126" ${FONT} font-size="9" fill="${c.ink}" text-anchor="middle" font-weight="700">PLC INTERLOCK</text>
  <line x1="462" y1="134" x2="560" y2="134" stroke="${c.a}" stroke-width="0.6" opacity="0.5"/>
  ${[['LIFE',1],['ZONE NEAR',1],['ZONE MID',0],['ZONE FAR',1],['HEALTH',1]].map(([n,v],i) => {
    const y = 156 + i*24;
    return `<text x="466" y="${y+3}" ${FONT} font-size="8" fill="${v ? c.dim : c.ink}">${n}</text>`
      + `<rect x="536" y="${y-7}" width="22" height="13" rx="2" stroke="${c.b}" stroke-width="1" fill="${v ? c.b : c.bg}" opacity="${v ? 0.85 : 1}"/>`
      + `<text x="547" y="${y+3}" ${FONT} font-size="8" fill="${v ? c.bg : c.b}" text-anchor="middle" font-weight="700">${v}</text>`;
  }).join('')}
  <line x1="462" y1="270" x2="560" y2="270" stroke="${c.a}" stroke-width="0.6" opacity="0.5"/>
  <text x="511" y="284" ${FONT} font-size="8" fill="${c.mute}" text-anchor="middle">HIGH = SAFE</text>
</svg>`,
  };

  // Auto-replace any .img-placeholder whose textContent matches a motif key.
  function replaceAll() {
    document.querySelectorAll('.img-placeholder').forEach(el => {
      const text = el.textContent.trim().replace(/\s+/g, ' ').toLowerCase();
      // The label may include extra whitespace from the SVG icon — find the matching key
      const key = Object.keys(MOTIFS).find(k => text.includes(k.toLowerCase()));
      if (!key) return;
      const svg = MOTIFS[key];
      const label = key;
      const wrap = document.createElement('div');
      wrap.className = 'spotlight-motif';
      wrap.innerHTML = svg + `<div class="spotlight-motif-label">${label}</div>`;
      el.replaceWith(wrap);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', replaceAll);
  else replaceAll();
})();
