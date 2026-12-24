import './service-illustration.css';

const paper = '#fffbf1';
const brass = '#e4b36a';
const sage = '#a9b197';
const linen = '#f1dfbf';

export function ServiceIllustration({ children }) {
  return (
    <svg className="service-art" width="84" height="68" viewBox="0 0 84 68"
      fill="none" stroke="#63472d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <circle cx="43" cy="33" r="28" fill="#f5e6c7" stroke="none" />
      {children}
      <path d="M5 59h3m4 0h58m4 0h4" />
    </svg>
  );
}

export function Home() {
  return (
    <>
      <path fill={sage} d="M12 53C2 53 8 29 12 24c4 5 10 29 0 29Z" />
      <path d="M12 59V40m0 8-3-4" />
      <path fill={paper} d="M42 29h26v30H42z" />
      <path fill={sage} d="M43 24h28v5H43z" />
      <path fill={linen} d="M49 36h13v14H49z" />
      <path d="M55.5 36v14M49 43h13" />
      <path fill={paper} d="M21 59V27l13-12 13 12v32Z" />
      <path fill={brass} d="m16 27 18-17 18 17-3 3-15-14-15 14Z" />
      <circle cx="34" cy="28" r="3" fill={brass} />
      <path fill={brass} d="M28 59V43a6 6 0 0 1 12 0v16Z" />
      <g className="art-door">
        <path fill={sage} d="M28 59V43a6 6 0 0 1 12 0v16Z" />
        <path d="M36 49v1" strokeWidth="2.4" />
      </g>
      <path fill={sage} d="M60 59a5 5 0 0 1 5-6 5 5 0 0 1 10 1v5Z" />
    </>
  );
}

export function Kitchen() {
  return (
    <>
      <path d="M11 40V12h29v15H11m14-15v15" fill={sage} />
      <path d="M21 22v1m8-1v1M52 7v6l-6 5h24l-6-5V7Z" fill={brass} />
      <path d="M52 13h12M46 18v2h24v-2M20 40v-6a4 4 0 0 1 8 0" />
      <path fill={paper} d="M11 43h59v16H11z" />
      <path fill={linen} d="M11 43h33v16H11z" />
      <path d="M27 43v16m-4-11v3m8-3v3m13-3h26m-19-2.5h1m4 0h1" />
      <path fill={sage} d="M50 51h14v5H50z" />
      <path fill={brass} d="M8 40h65v3H8z" />
      <g className="art-steam">
        <path d="M54 31c-3-2 3-4 0-6m6 7c-3-2 3-4 0-6" strokeWidth="1.4" />
      </g>
      <path fill={brass} d="M49 33h16v4q0 3-3 3H52q-3 0-3-3Zm0 1h-3m19 0h3" />
      <path className="art-lid" d="M48 33h18m-12 0v-2a3 2 0 0 1 6 0v2" />
    </>
  );
}

export function Bedroom() {
  return (
    <>
      <path fill={brass} d="M37 8a8 8 0 1 0 8 11 8 8 0 0 1-8-11Z" />
      <path d="M22 16h5m-2.5-2.5v5M49 9h4m-2-2v4" />
      <g className="art-light" stroke="#a86c1e">
        <circle cx="67" cy="30" r="13" fill="#ffda74" stroke="none" />
        <path d="M67 13v5m10 3 3-3m-23 3-3-3" />
      </g>
      <path fill={brass} d="m60 33 3-10h8l3 10Z" />
      <path d="M67 33v10m-4 0h8" />
      <path fill={linen} d="M58 44h18v12H58z" />
      <path d="M66 49h2m-7 7v3m12-3v3" />
      <path fill={sage} d="M10 44V32q0-6 6-6h31q6 0 6 6v12Z" />
      <rect x="15" y="32" width="15" height="10" rx="3" fill={paper} />
      <rect x="33" y="32" width="15" height="10" rx="3" fill={paper} />
      <rect x="7" y="40" width="49" height="15" rx="4" fill={paper} />
      <path d="M7 49h49m-45 6v4m41-4v4" />
      <path fill={brass} d="M34 40h13v13H34z" />
      <path d="M38 40v13" />
    </>
  );
}

export function Lounge() {
  return (
    <>
      <path fill={paper} d="M22 8h23v17H22z" />
      <circle cx="38" cy="14" r="2.5" fill={brass} stroke="none" />
      <path fill={sage} d="m22 22 7-7 7 6 5-3 4 4v3H22Z" strokeWidth="1.3" />
      <g className="art-plant">
        <path d="M69 45V28m0 13-7-7m7 3 6-7" />
        <path fill={sage} d="M69 30q-8-8-2-16 8 7 2 16ZM64 36q-10 0-10-10 10 1 10 10Zm7-3q0-10 9-11 0 10-9 11Z" />
      </g>
      <path fill={brass} d="M62 44h15l-2 15H64Z" />
      <path d="M63 48h13" />
      <path d="M13 46V36q0-6 6-6h26q6 0 6 6v10Z" fill={sage} />
      <g className="art-cushions">
        <path fill={brass} d="m16 36 10-2 2 10-10 2Z" />
        <path fill={paper} d="m37 34 10 2-2 10-10-2Z" />
      </g>
      <path fill={linen} d="M13 48q0-5 4-5h30q4 0 4 5v4H13Z" />
      <path d="M32 43v6m-19 6-1 4m39-4 1 4" />
      <path fill={sage} d="M7 43a4 4 0 0 1 8 0v6h34v-6a4 4 0 0 1 8 0v9q0 3-3 3H10q-3 0-3-3Z" />
    </>
  );
}

export function Office() {
  return (
    <>
      <path fill={paper} d="M22 59V16l22-8 12 7v44Z" />
      <path fill={sage} d="m44 8 12 7v44H44Z" />
      <path d="M50 20v13M33 12V6" />
      <g strokeWidth="1.25">
        <path className="art-windows" fill={linen} d="M28 20h4v5h-4Zm8 0h4v5h-4ZM28 30h4v5h-4Zm8 0h4v5h-4Z" />
        <path className="art-windows" fill={linen} d="M28 40h4v5h-4Zm8 0h4v5h-4Z" />
      </g>
      <path fill={brass} d="M29 59V50h11v9Z" />
      <path d="M34.5 50v9" />
      <path fill={paper} d="M49 59V35h20v24Z" />
      <path fill={brass} d="M47 31h24v5H47Z" />
      <path d="M54 41h10m-10 6h10m-10 6h6" />
      <path fill={sage} d="M14 53c-11 0-6-22 0-24 6 2 11 24 0 24ZM63 59a5 5 0 0 1 4-6 5 5 0 0 1 10 1v5Z" />
      <path d="M14 59V43m0 5 3-3" />
    </>
  );
}

export function Keys() {
  return (
    <>
      <path fill={sage} d="m13 39 16-15 16 15v17H13Z" />
      <path fill={paper} d="M24 56V45a5 5 0 0 1 10 0v11Z" />
      <path d="M20 55V43m18 0v12" strokeWidth="1.2" />
      <path fill={linen} d="m9 37 20-18 20 18-3 4-17-15-17 15Z" />
      <g className="art-key">
        <path fill={brass} d="M57 30 76 49l-6 6-4-4 2-2-4-4-3 3-4-4 3-3-9-9Z" />
        <circle cx="48" cy="25" r="11" fill={brass} />
        <circle cx="46" cy="23" r="4" fill={paper} />
        <path d="m57 34 13 13" strokeWidth="1.2" />
      </g>
      <path d="M29 21a9 9 0 1 1 17 2" strokeWidth="2.5" />
      <path className="art-glint" fill={brass} d="M68 9q0 8-7 8 7 0 7 8 0-8 7-8-7 0-7-8Z" strokeWidth="1.3" />
    </>
  );
}
