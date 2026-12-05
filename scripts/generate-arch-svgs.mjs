import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), 'public', 'images');
fs.mkdirSync(OUT, { recursive: true });

const writeSvg = (name, content) => {
  fs.writeFileSync(path.join(OUT, name), content.trim(), 'utf8');
};

// 1. BEFORE ROOM (Bare concrete & plaster shell, matching perspective with after-room.svg)
writeSvg('before-room.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <defs>
    <linearGradient id="skyBefore" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D8DFE5"/>
      <stop offset="100%" stop-color="#EEF1F3"/>
    </linearGradient>
    <linearGradient id="concreteWall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A8A6A1"/>
      <stop offset="55%" stop-color="#96948E"/>
      <stop offset="100%" stop-color="#7F7D78"/>
    </linearGradient>
    <linearGradient id="concreteFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8B8983"/>
      <stop offset="100%" stop-color="#6E6C66"/>
    </linearGradient>
    <linearGradient id="ceilingRaw" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#787670"/>
      <stop offset="100%" stop-color="#9B9993"/>
    </linearGradient>
  </defs>
  <!-- Back concrete wall -->
  <rect x="260" y="130" width="1080" height="580" fill="url(#concreteWall)"/>
  <!-- Formwork tie holes & subtle plaster seams -->
  <g fill="#6E6C67" opacity="0.35">
    <circle cx="420" cy="260" r="4"/><circle cx="720" cy="260" r="4"/><circle cx="1020" cy="260" r="4"/>
    <circle cx="420" cy="480" r="4"/><circle cx="720" cy="480" r="4"/><circle cx="1020" cy="480" r="4"/>
  </g>
  <line x1="260" y1="360" x2="1340" y2="360" stroke="#7A7872" stroke-width="1.5" opacity="0.4"/>
  <!-- Ceiling -->
  <polygon points="0,0 1600,0 1340,130 260,130" fill="url(#ceilingRaw)"/>
  <!-- Exposed conduit pipe on ceiling -->
  <line x1="400" y1="65" x2="1200" y2="65" stroke="#5A5854" stroke-width="6"/>
  <circle cx="800" cy="65" r="10" fill="#464440"/>
  <!-- Floor -->
  <polygon points="260,710 1340,710 1600,1000 0,1000" fill="url(#concreteFloor)"/>
  <!-- Left Window Wall -->
  <polygon points="0,0 260,130 260,710 0,1000" fill="#8E8C86"/>
  <!-- Floor-to-ceiling raw window opening -->
  <polygon points="45,90 235,165 235,680 45,860" fill="url(#skyBefore)"/>
  <line x1="140" y1="127" x2="140" y2="770" stroke="#363532" stroke-width="6"/>
  <polygon points="45,90 235,165 235,680 45,860" fill="none" stroke="#363532" stroke-width="8"/>
  <!-- Right bare wall -->
  <polygon points="1340,130 1600,0 1600,1000 1340,710" fill="#9A9791"/>
  <!-- Unfinished electrical junction boxes -->
  <rect x="765" y="390" width="70" height="45" fill="#5D5B57" stroke="#454340" stroke-width="2"/>
  <rect x="480" y="610" width="32" height="22" fill="#5D5B57"/>
  <rect x="1100" y="610" width="32" height="22" fill="#5D5B57"/>
  <!-- Daylight floor reflection -->
  <polygon points="235,680 680,710 520,1000 0,1000" fill="#FFFFFF" opacity="0.14"/>
</svg>
`);

// 2. AFTER ROOM (Luxury Modular Living Room, exact matching perspective)
writeSvg('after-room.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <defs>
    <linearGradient id="skyAfter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8EEF2"/>
      <stop offset="100%" stop-color="#FDF8EF"/>
    </linearGradient>
    <linearGradient id="ivoryWall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7F3EB"/>
      <stop offset="100%" stop-color="#EAE3D5"/>
    </linearGradient>
    <linearGradient id="walnutGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4A3224"/>
      <stop offset="50%" stop-color="#5E402F"/>
      <stop offset="100%" stop-color="#3E291D"/>
    </linearGradient>
    <linearGradient id="oakFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C9B295"/>
      <stop offset="100%" stop-color="#A68B6B"/>
    </linearGradient>
    <linearGradient id="travertine" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E7DFD2"/>
      <stop offset="50%" stop-color="#D9CEBC"/>
      <stop offset="100%" stop-color="#E5DDD0"/>
    </linearGradient>
    <radialGradient id="coveGlow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#FFE7BA" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#FFE7BA" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Back Ivory Plaster Wall -->
  <rect x="260" y="130" width="1080" height="580" fill="url(#ivoryWall)"/>
  <!-- False Ceiling with Recessed Warm Cove -->
  <polygon points="0,0 1600,0 1340,130 260,130" fill="#F2EDE4"/>
  <polygon points="210,30 1390,30 1310,115 290,115" fill="#EAE3D6"/>
  <rect x="290" y="113" width="1020" height="6" fill="#FFE4B5" opacity="0.9"/>
  <ellipse cx="800" cy="145" rx="520" ry="70" fill="url(#coveGlow)"/>
  <!-- Oak Herringbone Floor -->
  <polygon points="260,710 1340,710 1600,1000 0,1000" fill="url(#oakFloor)"/>
  <!-- Subtle floor plank lines -->
  <g stroke="#8F7354" stroke-width="1" opacity="0.28">
    <line x1="400" y1="710" x2="220" y2="1000"/><line x1="600" y1="710" x2="500" y2="1000"/>
    <line x1="800" y1="710" x2="800" y2="1000"/><line x1="1000" y1="710" x2="1100" y2="1000"/>
    <line x1="1200" y1="710" x2="1380" y2="1000"/>
  </g>
  <!-- Left Window Wall + Sheer Drapes -->
  <polygon points="0,0 260,130 260,710 0,1000" fill="#EFEAE0"/>
  <polygon points="45,90 235,165 235,680 45,860" fill="url(#skyAfter)"/>
  <line x1="140" y1="127" x2="140" y2="770" stroke="#1E1D1B" stroke-width="5"/>
  <polygon points="45,90 235,165 235,680 45,860" fill="none" stroke="#1E1D1B" stroke-width="7"/>
  <!-- Soft sheer curtain on left edge -->
  <polygon points="20,65 82,102 82,835 20,910" fill="#F9F6F0" opacity="0.82"/>
  <!-- Right Wall -->
  <polygon points="1340,130 1600,0 1600,1000 1340,710" fill="#EDE7DC"/>
  <!-- Fluted Walnut Architectural Feature Wall & TV Unit -->
  <rect x="460" y="160" width="680" height="430" fill="url(#walnutGrad)"/>
  <g stroke="#2F1E14" stroke-width="3" opacity="0.55">
    <line x1="485" y1="160" x2="485" y2="590"/><line x1="510" y1="160" x2="510" y2="590"/>
    <line x1="535" y1="160" x2="535" y2="590"/><line x1="560" y1="160" x2="560" y2="590"/>
    <line x1="585" y1="160" x2="585" y2="590"/><line x1="1015" y1="160" x2="1015" y2="590"/>
    <line x1="1040" y1="160" x2="1040" y2="590"/><line x1="1065" y1="160" x2="1065" y2="590"/>
    <line x1="1090" y1="160" x2="1090" y2="590"/><line x1="1115" y1="160" x2="1115" y2="590"/>
  </g>
  <!-- Travertine Marble TV Center Backdrop -->
  <rect x="610" y="180" width="380" height="380" fill="url(#travertine)"/>
  <!-- Ultra-slim Architectural TV -->
  <rect x="645" y="255" width="310" height="178" rx="3" fill="#161514" stroke="#9C7A54" stroke-width="2"/>
  <rect x="653" y="263" width="294" height="162" fill="#232220"/>
  <!-- Floating Walnut & Bronze Credenza -->
  <rect x="430" y="590" width="740" height="72" fill="#462F21"/>
  <rect x="430" y="586" width="740" height="8" fill="#E3DACB"/>
  <rect x="430" y="662" width="740" height="4" fill="#FFE0A6" opacity="0.8"/>
  <!-- Boucle Rug -->
  <polygon points="390,745 1210,745 1370,965 230,965" fill="#E7E0D3"/>
  <!-- Modular Boucle Sofa -->
  <rect x="470" y="725" width="660" height="110" rx="18" fill="#F2ECE1" stroke="#D5CCBC" stroke-width="2"/>
  <rect x="485" y="675" width="200" height="65" rx="14" fill="#EAE2D4"/>
  <rect x="698" y="675" width="204" height="65" rx="14" fill="#EAE2D4"/>
  <rect x="915" y="675" width="200" height="65" rx="14" fill="#EAE2D4"/>
  <!-- Travertine Plinth Coffee Table -->
  <rect x="650" y="835" width="300" height="42" rx="4" fill="url(#travertine)" stroke="#C9BCA8" stroke-width="1.5"/>
  <rect x="705" y="877" width="60" height="32" fill="#CFC4B2"/>
  <rect x="835" y="877" width="60" height="32" fill="#CFC4B2"/>
  <!-- Muted Bronze Pendant Lights -->
  <line x1="1220" y1="60" x2="1220" y2="330" stroke="#9C7A54" stroke-width="2"/>
  <ellipse cx="1220" cy="342" rx="34" ry="12" fill="#9C7A54"/>
  <ellipse cx="1220" cy="348" rx="22" ry="6" fill="#FFE6B8"/>
  <!-- Soft Daylight Wash on Floor -->
  <polygon points="235,680 680,710 520,1000 0,1000" fill="#FFF8EA" opacity="0.16"/>
</svg>
`);

// 3. LUXURY APARTMENT
writeSvg('project-luxury-apt.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <defs>
    <linearGradient id="bgLux" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F6F2EA"/>
      <stop offset="100%" stop-color="#E4DCCE"/>
    </linearGradient>
    <linearGradient id="walnutLux" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5B3D2C"/>
      <stop offset="100%" stop-color="#3B261A"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#bgLux)"/>
  <!-- Architectural wall paneling -->
  <rect x="120" y="90" width="680" height="580" fill="#EFE9DD" stroke="#D5CBB8" stroke-width="2"/>
  <rect x="840" y="90" width="640" height="580" fill="#DCE4EA"/>
  <!-- Mullioned glass windows -->
  <g stroke="#1D1B18" stroke-width="8" fill="none">
    <rect x="840" y="90" width="640" height="580"/>
    <line x1="1053" y1="90" x2="1053" y2="670"/>
    <line x1="1266" y1="90" x2="1266" y2="670"/>
  </g>
  <!-- Floor -->
  <rect x="0" y="670" width="1600" height="330" fill="#C4AD8F"/>
  <!-- Walnut Credenza & Art Niche -->
  <rect x="180" y="160" width="540" height="340" fill="url(#walnutLux)"/>
  <rect x="260" y="210" width="380" height="240" fill="#F4EFE6"/>
  <circle cx="450" cy="330" r="78" fill="#9C7A54" opacity="0.22"/>
  <path d="M350 385 Q450 245 550 385" fill="none" stroke="#5B3D2C" stroke-width="4"/>
  <!-- Low Modular Sofa -->
  <rect x="140" y="610" width="760" height="150" rx="20" fill="#F5F0E6" stroke="#D6CCBA" stroke-width="2"/>
  <rect x="160" y="545" width="230" height="75" rx="14" fill="#EAE2D3"/>
  <rect x="405" y="545" width="230" height="75" rx="14" fill="#EAE2D3"/>
  <rect x="650" y="545" width="230" height="75" rx="14" fill="#EAE2D3"/>
  <!-- Travertine Coffee Table -->
  <rect x="330" y="790" width="420" height="65" rx="6" fill="#E3DACB" stroke="#BFA98E" stroke-width="2"/>
  <!-- Bronze Sculptural Floor Lamp -->
  <line x1="1040" y1="300" x2="1040" y2="750" stroke="#9C7A54" stroke-width="6"/>
  <ellipse cx="1040" cy="755" rx="45" ry="12" fill="#2A2622"/>
  <circle cx="1040" cy="285" r="36" fill="#FFF3D6" stroke="#9C7A54" stroke-width="4"/>
</svg>
`);

// 4. COMPACT APARTMENT
writeSvg('project-compact-apt.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <rect width="1600" height="1000" fill="#F3EFE6"/>
  <rect x="0" y="700" width="1600" height="300" fill="#D5C3AA"/>
  <!-- Seamless Floor-to-Ceiling Modular Storage Wall -->
  <rect x="120" y="80" width="1360" height="620" fill="#E6DFD2" stroke="#C8BFAE" stroke-width="2"/>
  <!-- Vertical modular cabinet seams -->
  <g stroke="#B8AE9C" stroke-width="2">
    <line x1="340" y1="80" x2="340" y2="700"/>
    <line x1="560" y1="80" x2="560" y2="700"/>
    <line x1="1040" y1="80" x2="1040" y2="700"/>
    <line x1="1260" y1="80" x2="1260" y2="700"/>
  </g>
  <!-- Integrated Oak Study & Media Niche -->
  <rect x="560" y="210" width="480" height="320" fill="#B68F66"/>
  <rect x="580" y="230" width="440" height="280" fill="#F6F2EA"/>
  <!-- Floating oak desk -->
  <rect x="560" y="510" width="480" height="24" fill="#8C6542"/>
  <!-- Minimalist Bronze Handles -->
  <rect x="322" y="340" width="6" height="80" rx="3" fill="#9C7A54"/>
  <rect x="352" y="340" width="6" height="80" rx="3" fill="#9C7A54"/>
  <rect x="1242" y="340" width="6" height="80" rx="3" fill="#9C7A54"/>
  <rect x="1272" y="340" width="6" height="80" rx="3" fill="#9C7A54"/>
  <!-- Compact Lounge Chair -->
  <rect x="700" y="560" width="200" height="130" rx="18" fill="#4A453F"/>
  <rect x="720" y="690" width="14" height="75" fill="#2A2622"/>
  <rect x="866" y="690" width="14" height="75" fill="#2A2622"/>
</svg>
`);

// 5. COMMERCIAL INTERIORS
writeSvg('project-commercial.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <rect width="1600" height="1000" fill="#25221E"/>
  <rect x="0" y="680" width="1600" height="320" fill="#3A3530"/>
  <!-- Vertical Acoustic Walnut Slats -->
  <rect x="100" y="80" width="1400" height="600" fill="#2F2A25"/>
  <g fill="#5E402F">
    ${Array.from({ length: 34 }, (_, i) => `<rect x="${120 + i * 40}" y="80" width="18" height="600"/>`).join('')}
  </g>
  <!-- Warm Indirect Lighting Strip -->
  <rect x="100" y="80" width="1400" height="10" fill="#FFE0A3" opacity="0.85"/>
  <!-- Monolithic Travertine Reception Desk -->
  <rect x="360" y="510" width="880" height="210" fill="#E3DACB"/>
  <rect x="360" y="510" width="880" height="18" fill="#F2ECE1"/>
  <rect x="400" y="720" width="800" height="8" fill="#9C7A54"/>
  <!-- Bronze Brand Emblem -->
  <circle cx="800" cy="310" r="64" fill="none" stroke="#9C7A54" stroke-width="3"/>
  <circle cx="800" cy="310" r="44" fill="none" stroke="#C5A37A" stroke-width="1.5"/>
</svg>
`);

// 6. STUDIO ABOUT (Material Board on Travertine Table)
writeSvg('studio-about.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <rect width="1600" height="1000" fill="#EFEAE0"/>
  <!-- Travertine Worktable -->
  <rect x="140" y="140" width="1320" height="720" rx="8" fill="#E3DACB" stroke="#C9BCA8" stroke-width="3"/>
  <!-- Walnut Veneer Sample -->
  <rect x="240" y="240" width="320" height="220" fill="#523626"/>
  <rect x="260" y="260" width="280" height="180" fill="none" stroke="#8C6542" stroke-width="1.5" opacity="0.5"/>
  <!-- Oak Veneer Sample -->
  <rect x="280" y="340" width="320" height="220" fill="#B8956E"/>
  <!-- Boucle & Linen Swatches -->
  <rect x="650" y="230" width="260" height="260" fill="#F7F3EB" stroke="#D5CBB8" stroke-width="2"/>
  <rect x="690" y="270" width="260" height="260" fill="#D9CEBC" stroke="#BFB39E" stroke-width="2"/>
  <!-- Brushed Bronze Hardware Samples -->
  <rect x="1030" y="260" width="280" height="44" rx="6" fill="#9C7A54"/>
  <rect x="1030" y="330" width="280" height="44" rx="6" fill="#2A2622"/>
  <circle cx="1080" cy="480" r="46" fill="#9C7A54"/>
  <circle cx="1210" cy="480" r="46" fill="#C9BCA8"/>
  <!-- Architectural Blueprint Roll -->
  <rect x="260" y="630" width="1060" height="140" fill="#FAF7F2" stroke="#D0C7B8" stroke-width="2"/>
  <g stroke="#9C7A54" stroke-width="1.5" opacity="0.6">
    <line x1="310" y1="670" x2="1270" y2="670"/>
    <line x1="310" y1="710" x2="980" y2="710"/>
    <rect x="1040" y="655" width="190" height="90" fill="none"/>
  </g>
</svg>
`);

console.log('Generated 6 architectural SVG renders in public/images/');
