// The bridge and the small weather glyphs.
{
  const cable = x => 170 + 225 * (1 - ((x - 1145) / 325) ** 2);
  const left = x => 170 + 250 * ((820 - x) / 820) ** 0.55;
  const line = (f, a, b) => { let d = ''; for (let x = a; x <= b; x += 10) d += `${d ? 'L' : 'M'}${x} ${f(x).toFixed(1)}`; return d; };
  const hang = (f, a, b) => { let d = ''; for (let x = a; x <= b; x += 26) d += `M${x} ${f(x).toFixed(1)}V430`; return d; };
  const tower = x => `<g><path class="b1" d="M${x - 17} 158h12v372h-12zM${x + 5} 158h12v372h-12z"/><path class="b2" d="M${x - 9} 158h4v372h-4zM${x + 13} 158h4v372h-4z"/>
    <path class="b1" d="M${x - 17} 158h34v12h-34zM${x - 17} 238h34v10h-34zM${x - 17} 330h34v10h-34z"/><path class="pier" d="M${x - 34} 522h68l8 40h-84z"/></g>`;
  const cloud = (x, y, s, c) => `<path class="cloud ${c}" transform="translate(${x} ${y}) scale(${s})" d="M20 60a30 30 0 0 1 6-59 44 44 0 0 1 80-4 34 34 0 0 1 58 20 22 22 0 0 1-2 43z"/>`;
  let rain = '';
  for (let i = 0; i < 90; i++) { const x = (i * 173) % 1480, y = (i * 97) % 520; rain += `M${x} ${y}l-9 30`; }

  window.bridgeScene = `<svg viewBox="0 0 1440 660" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <circle class="sun" cx="1190" cy="190" r="58"/><path class="moon" d="M1190 132a62 62 0 1 0 46 100 52 52 0 0 1-46-100z"/>
    ${cloud(930, 110, 1, 'c1')}${cloud(1230, 215, .8, 'c1')}${cloud(960, 60, 1.5, 'c2')}${cloud(690, 150, 1.1, 'c2')}${cloud(1220, 70, 1.6, 'c2')}
    <path class="h1" d="M0 470C140 400 250 415 360 440S560 380 700 420s240-60 400-10 220-40 340-20v160H0z"/>
    <path class="h2" d="M0 500c120-50 260-40 400-14s260-30 420-6 330-44 620-6v90H0z"/>
    <path class="sea" d="M0 520h1440v140H0z"/><path class="glint" d="M700 548h150M910 566h90M1040 545h210M560 580h120M1120 590h160M150 560h180M330 590h110M800 612h170"/>
    ${tower(820)}${tower(1470)}
    <path class="hang" d="${hang(left, 14, 800)}${hang(cable, 846, 1440)}"/>
    <path class="cab" d="${line(left, 0, 820)}${line(cable, 820, 1440)}"/>
    <path class="b1" d="M0 428h1440v13H0z"/><path class="b2" d="M0 441h1440v5H0z"/>
    <g transform="translate(180)"><path class="brolly" d="M786 385a31 27 0 0 1 62 0zM816 385h2v22h-2z"/>
      <circle class="skin" cx="806" cy="393" r="6.5"/><path class="p1" d="M799 401h14l2 16h-18z"/><path class="leg" d="M801 416l-2 13M811 416l3 13"/>
      <circle class="skin" cx="829" cy="390" r="7"/><path class="p2" d="M821 398h16l2 18h-20z"/><path class="leg" d="M824 415l-3 14M834 415l3 14"/></g>
    <path class="rain" d="${rain}"/><path class="fog" d="M420 470h900v26H420zM600 508h840v18H600z"/></svg>`;

  const g = {
    great: '<circle cx="20" cy="20" r="8" class="gs"/><path class="gl" d="M20 4v4M20 32v4M4 20h4M32 20h4M8.7 8.7l2.8 2.8M28.5 28.5l2.8 2.8M8.7 31.3l2.8-2.8M28.5 11.5l2.8-2.8"/>',
    good: '<circle cx="15" cy="15" r="8" class="gs"/><path class="gc" d="M14 33a6 6 0 0 1 0-12 9 9 0 0 1 17 1 5.5 5.5 0 0 1 0 11z"/>',
    okay: '<path class="gc" d="M10 29a7 7 0 0 1 0-14 11 11 0 0 1 20.5 1A6.5 6.5 0 0 1 31 29z"/>',
    stressed: '<path class="gc" d="M10 23a6.5 6.5 0 0 1 0-13 10.5 10.5 0 0 1 20 1 6 6 0 0 1 .5 12z"/><path class="gb" d="M21 19l-6 9h5l-2 8 8-11h-5l3-6z"/>',
    down: '<path class="gc" d="M10 22a6.5 6.5 0 0 1 0-13 10.5 10.5 0 0 1 20 1 6 6 0 0 1 .5 12z"/><path class="gr" d="M12 26l-2 7M20 26l-2 7M28 26l-2 7"/>',
  };
  window.glyph = m => `<svg class="glyph" viewBox="0 0 40 40" aria-hidden="true">${g[m]}</svg>`;
}
