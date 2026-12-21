// components/snow-day/snow-day.html.js
//
// The sledding strip that rides inside the index Portfolio card (point-6
// port from ~/Documents/animation/snow-day.html). Four phase-offset fields
// share one 16s slide so the parade keeps constant spacing and never
// overlaps. The characters' palette is art and stays literal here under
// the dated R2 exemption in build/budget.js (this file and
// peekaboo-maid.html.js only); the strip's own CSS has no colour at all.
//
// All elements are <span>: the card renders desc inside <p>, where only
// phrasing content is valid — a <div> there would close the paragraph.

export const SnowDay = {
  html() {
    return `<span class="snowscene">

  <!-- Row 1. My Melody (back) + Kuromi (front) sharing one purple sled, left to right -->
  <span class="field f1"><span class="runner"><span class="sled">
    <svg viewBox="0 0 190 140" role="img" aria-label="My Melody and Kuromi sledding together">
      <!-- snow spray -->
      <g fill="#fff" opacity=".85">
        <circle cx="184" cy="126" r="5"/><circle cx="176" cy="131" r="3.4"/><circle cx="168" cy="127" r="2.4"/>
      </g>
      <!-- sled back -->
      <path d="M52 102 H158 Q178 102 178 113 Q178 124 158 124 H46 Q26 124 17 108 Q12 98 22 97 Q30 96 33 102Z"
            fill="#b7a6ec" stroke="#7b66ba" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M40 114 H170" stroke="#8f79cd" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M58 104 H148" stroke="#d9cdf8" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>

      <!-- My Melody -->
      <g stroke-linejoin="round">
        <path d="M112 107 Q110 84 132 82 Q154 84 152 107 Z" fill="#f9a9c9" stroke="#d97ba6" stroke-width="2.4"/>
        <path d="M119 36 Q110 8 121 5 Q132 4 131 34 Z" fill="#f9a9c9" stroke="#d97ba6" stroke-width="2.4"/>
        <path d="M149 34 Q148 6 159 6 Q169 8 160 38 Z" fill="#f9a9c9" stroke="#d97ba6" stroke-width="2.4"/>
        <path d="M123 30 Q118 15 123 12 Q128 12 128 29 Z" fill="#ffc9dd"/>
        <path d="M154 29 Q154 14 159 13 Q163 14 156 32 Z" fill="#ffc9dd"/>
        <ellipse cx="133" cy="50" rx="31" ry="29" fill="#f9a9c9" stroke="#d97ba6" stroke-width="2.4"/>
        <path d="M110 45 Q114 27 130 24" stroke="#ffd0e1" stroke-width="3" fill="none" stroke-linecap="round"/>
        <ellipse cx="131" cy="55" rx="21.5" ry="19.5" fill="#fffafd" stroke="#e39ab9" stroke-width="2"/>
        <ellipse cx="123" cy="53" rx="2.3" ry="2.9" fill="#3b2b33"/>
        <ellipse cx="139" cy="53" rx="2.3" ry="2.9" fill="#3b2b33"/>
        <circle cx="123.8" cy="52" r=".9" fill="#fff"/><circle cx="139.8" cy="52" r=".9" fill="#fff"/>
        <path d="M119.5 50.5 l-3 -2 M142.5 50.5 l3 -2" stroke="#3b2b33" stroke-width="1.3" stroke-linecap="round"/>
        <ellipse cx="118" cy="60" rx="3.6" ry="2.1" fill="#ffc0d6"/><ellipse cx="144" cy="60" rx="3.6" ry="2.1" fill="#ffc0d6"/>
        <path d="M127 61 Q131 65 135 61" stroke="#3b2b33" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        <!-- light-blue bow, viewer's left -->
        <g transform="translate(103,29) rotate(-15)">
          <path d="M0 0 L-17 -8 L-17 8 Z" fill="#a9d4f5" stroke="#6ba3d6" stroke-width="2" stroke-linejoin="round"/>
          <path d="M0 0 L17 -8 L17 8 Z" fill="#a9d4f5" stroke="#6ba3d6" stroke-width="2" stroke-linejoin="round"/>
          <path d="M-12 -3.5 L-6 -1.5 M12 -3.5 L6 -1.5" stroke="#e3f3ff" stroke-width="1.6" stroke-linecap="round"/>
          <circle r="4.2" fill="#c4e4fb" stroke="#6ba3d6" stroke-width="2"/>
        </g>
      </g>

      <!-- Kuromi -->
      <g stroke-linejoin="round">
        <path d="M42 111 Q40 84 62 82 Q84 84 82 111 Z" fill="#4a3a70" stroke="#2d2348" stroke-width="2.4"/>
        <path d="M42 33 Q28 21 25 7 Q25 2 31 4 Q45 12 55 27 Z" fill="#4a3a70" stroke="#2d2348" stroke-width="2.4"/>
        <path d="M82 33 Q96 21 99 7 Q99 2 93 4 Q79 12 69 27 Z" fill="#4a3a70" stroke="#2d2348" stroke-width="2.4"/>
        <path d="M36 26 Q31 17 31 11" stroke="#7c68b3" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M88 26 Q93 17 93 11" stroke="#7c68b3" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="62" cy="55" rx="34" ry="32" fill="#4a3a70" stroke="#2d2348" stroke-width="2.4"/>
        <path d="M34 50 Q38 31 56 27" stroke="#7c68b3" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
        <ellipse cx="62" cy="63" rx="24" ry="21.5" fill="#fdf6fb" stroke="#33284f" stroke-width="2"/>
        <!-- pink skull on hood -->
        <g>
          <ellipse cx="62" cy="35" rx="9" ry="7.5" fill="#f7c1dc" stroke="#b0739c" stroke-width="1.8"/>
          <rect x="56.8" y="39.6" width="10.4" height="5.4" rx="2.2" fill="#f7c1dc" stroke="#b0739c" stroke-width="1.8"/>
          <ellipse cx="58.8" cy="34.6" rx="1.5" ry="1.9" fill="#4a3a70"/>
          <ellipse cx="65.2" cy="34.6" rx="1.5" ry="1.9" fill="#4a3a70"/>
          <path d="M62 37 l-1 1.7 h2 Z" fill="#4a3a70"/>
        </g>
        <ellipse cx="53" cy="61" rx="3" ry="3.4" fill="#241c3a"/>
        <ellipse cx="71" cy="61" rx="3" ry="3.4" fill="#241c3a"/>
        <circle cx="54" cy="60" r=".9" fill="#fff"/><circle cx="72" cy="60" r=".9" fill="#fff"/>
        <path d="M49 57.5 l-2.6 -2 M75 57.5 l2.6 -2" stroke="#241c3a" stroke-width="1.3" stroke-linecap="round"/>
        <ellipse cx="47.5" cy="68" rx="3.6" ry="2.1" fill="#ffc0d6"/><ellipse cx="76.5" cy="68" rx="3.6" ry="2.1" fill="#ffc0d6"/>
        <path d="M55 69.5 Q62 75.5 70 68.5" stroke="#241c3a" stroke-width="1.9" fill="none" stroke-linecap="round"/>
        <circle cx="31" cy="101" r="5.5" fill="#fff" stroke="#2d2348" stroke-width="2.2"/>
      </g>

      <!-- Melody's arm resting forward -->
      <g fill="none" stroke-linecap="round">
        <path d="M124 86 Q112 86 104 89" stroke="#d97ba6" stroke-width="11"/>
        <path d="M124 86 Q112 86 104 89" stroke="#f9a9c9" stroke-width="7"/>
      </g>
      <circle cx="101" cy="89.5" r="4.8" fill="#fffafd" stroke="#d97ba6" stroke-width="2"/>

      <!-- sled front lip -->
      <rect x="50" y="101" width="114" height="10" rx="5" fill="#cdb9f0" stroke="#7b66ba" stroke-width="2"/>
    </svg>
  </span></span></span>

  <!-- Row 2. Hello Kitty, left to right -->
  <span class="field f2"><span class="runner"><span class="sled">
    <svg viewBox="0 0 160 132" role="img" aria-label="Hello Kitty in a sled">
      <g fill="#fff" opacity=".85">
        <circle cx="152" cy="124" r="4.4"/><circle cx="145" cy="128" r="3"/><circle cx="138" cy="125" r="2"/>
      </g>
      <!-- sled -->
      <path d="M30 104 H140 Q154 104 154 114 Q154 122 140 122 H36 Q20 122 14 110 Q9 100 19 100 Q26 100 28 104Z"
            fill="#fde8f3" stroke="#d898b8" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 114 H148" stroke="#eab6d0" stroke-width="4" stroke-linecap="round"/>
      <path d="M60 108 H124" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
      <rect x="36" y="93" width="98" height="12" rx="6" fill="#ffe6a0" stroke="#d9b25e" stroke-width="2"/>

      <!-- body: yellow sleeves, blue overalls, paws -->
      <g stroke-linejoin="round">
        <ellipse cx="56" cy="89" rx="10" ry="8" fill="#ffe08f" stroke="#d9b25e" stroke-width="2.2"/>
        <ellipse cx="104" cy="89" rx="10" ry="8" fill="#ffe08f" stroke="#d9b25e" stroke-width="2.2"/>
        <path d="M55 107 Q53 84 80 82 Q107 84 105 107 Z" fill="#93c0f1" stroke="#5f92c9" stroke-width="2.4"/>
        <path d="M66 86 Q80 81 94 86 L94 96 Q80 91 66 96 Z" fill="#a9d0f7" stroke="#5f92c9" stroke-width="2"/>
        <path d="M69 82 L69 91 M91 82 L91 91" stroke="#5f92c9" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="70" cy="94" r="1.6" fill="#fff" stroke="#5f92c9" stroke-width="1.2"/>
        <circle cx="90" cy="94" r="1.6" fill="#fff" stroke="#5f92c9" stroke-width="1.2"/>
        <circle cx="48" cy="96" r="5.6" fill="#fff" stroke="#d0a3b3" stroke-width="2.2"/>
        <circle cx="112" cy="96" r="5.6" fill="#fff" stroke="#d0a3b3" stroke-width="2.2"/>
      </g>

      <!-- head -->
      <g stroke-linejoin="round">
        <path d="M46 33 Q36 12 42 7 Q48 4 57 12 L67 24 Z" fill="#fff" stroke="#d9aab9" stroke-width="2.4"/>
        <path d="M114 33 Q124 12 118 7 Q112 4 103 12 L93 24 Z" fill="#fff" stroke="#d9aab9" stroke-width="2.4"/>
        <ellipse cx="80" cy="53" rx="38" ry="34" fill="#fff" stroke="#d9aab9" stroke-width="2.4"/>
        <ellipse cx="67" cy="51" rx="3.4" ry="4.6" fill="#2f2830"/>
        <ellipse cx="93" cy="51" rx="3.4" ry="4.6" fill="#2f2830"/>
        <circle cx="68" cy="49.4" r="1.1" fill="#fff"/><circle cx="94" cy="49.4" r="1.1" fill="#fff"/>
        <path d="M62.5 48.5 l-3.2 -2.4 M62.5 52 l-3.6 -.4 M97.5 48.5 l3.2 -2.4 M97.5 52 l3.6 -.4"
              stroke="#2f2830" stroke-width="1.3" stroke-linecap="round"/>
        <ellipse cx="80" cy="60" rx="4.6" ry="3.4" fill="#ffcf5c" stroke="#d9a94e" stroke-width="1.6"/>
        <ellipse cx="79" cy="59" rx="1.4" ry=".9" fill="#fff" opacity=".8"/>
        <ellipse cx="57" cy="63" rx="4.2" ry="2.4" fill="#ffc4d8"/><ellipse cx="103" cy="63" rx="4.2" ry="2.4" fill="#ffc4d8"/>
        <g stroke="#55454e" stroke-width="1.4" stroke-linecap="round" fill="none">
          <path d="M44 47 L26 43"/><path d="M43 54 L24 54"/><path d="M45 61 L27 65"/>
          <path d="M116 47 L134 43"/><path d="M117 54 L136 54"/><path d="M115 61 L133 65"/>
        </g>
        <!-- pink bow, viewer's right -->
        <g transform="translate(108,22) rotate(10)">
          <path d="M0 0 L-18 -8.5 L-18 8.5 Z" fill="#ff9cc6" stroke="#e0729f" stroke-width="2" stroke-linejoin="round"/>
          <path d="M0 0 L18 -8.5 L18 8.5 Z" fill="#ff9cc6" stroke="#e0729f" stroke-width="2" stroke-linejoin="round"/>
          <path d="M-13 -3.5 L-6 -1.4 M13 -3.5 L6 -1.4" stroke="#ffd3e6" stroke-width="1.6" stroke-linecap="round"/>
          <circle r="4.8" fill="#ffb8d6" stroke="#e0729f" stroke-width="2"/>
        </g>
      </g>

      <!-- sled front lip, feet and paws -->
      <rect x="28" y="99" width="118" height="11" rx="5.5" fill="#fde8f3" stroke="#d898b8" stroke-width="2.4"/>
      <ellipse cx="70" cy="102" rx="6.5" ry="4.2" fill="#ffe08f" stroke="#d9b25e" stroke-width="2"/>
      <ellipse cx="90" cy="102" rx="6.5" ry="4.2" fill="#ffe08f" stroke="#d9b25e" stroke-width="2"/>
    </svg>
  </span></span></span>

  <!-- Row 3. Pompompurin, left to right -->
  <span class="field f3"><span class="runner"><span class="sled">
    <svg viewBox="0 0 170 132" role="img" aria-label="Pompompurin lying on a pink sled">
      <g fill="#fff" opacity=".85">
        <circle cx="162" cy="124" r="4.8"/><circle cx="154" cy="128" r="3.2"/><circle cx="146" cy="125" r="2.2"/>
      </g>
      <!-- sled -->
      <path d="M36 104 H148 Q162 104 162 114 Q162 122 148 122 H42 Q24 122 16 110 Q10 98 20 98 Q28 98 30 104Z"
            fill="#f4a7d4" stroke="#d46ba8" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 114 H154" stroke="#dd7fb8" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M60 108 H130" stroke="#ffd6ec" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
      <rect x="40" y="95" width="108" height="10" rx="5" fill="#f9c4e2" stroke="#d46ba8" stroke-width="2"/>

      <!-- tail + body (right) -->
      <circle cx="146" cy="78" r="5.6" fill="#fce08f" stroke="#d8a648" stroke-width="2.2"/>
      <ellipse cx="103" cy="83" rx="45" ry="18" fill="#fce08f" stroke="#d8a648" stroke-width="2.4"/>
      <ellipse cx="112" cy="74" rx="27" ry="5.5" fill="#fff3c9" opacity=".9"/>
      <!-- sparkle star on back -->
      <path d="M130 60 L132.4 65 L137.4 67.4 L132.4 69.8 L130 74.8 L127.6 69.8 L122.6 67.4 L127.6 65 Z"
            fill="#fff0a8" stroke="#e0b24a" stroke-width="1.2" stroke-linejoin="round"/>
      <!-- paws -->
      <ellipse cx="123" cy="99" rx="8" ry="4.6" fill="#fce08f" stroke="#d8a648" stroke-width="2.2"/>
      <ellipse cx="66" cy="98" rx="7.4" ry="4.4" fill="#fce08f" stroke="#d8a648" stroke-width="2.2"/>

      <!-- ears behind head -->
      <g stroke="#6e4927" stroke-width="2.2">
        <ellipse cx="31" cy="69" rx="7.5" ry="12" fill="#96683c" transform="rotate(-18 31 69)"/>
        <ellipse cx="68" cy="58" rx="6.5" ry="11" fill="#96683c" transform="rotate(20 68 58)"/>
      </g>
      <!-- head -->
      <circle cx="50" cy="65" r="22.5" fill="#fce08f" stroke="#d8a648" stroke-width="2.4"/>
      <!-- beret -->
      <path d="M29 54 Q30 33 50 32 Q70 33 71 51 Q52 44 29 54 Z"
            fill="#8f6137" stroke="#6e4927" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 33 Q48 26 53 23" stroke="#6e4927" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M34 49 Q50 42 66 48" stroke="#b07d4f" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>
      <path d="M40 40 Q48 35 58 38" stroke="#c08e5d" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
      <!-- face -->
      <path d="M37 64 Q41 59 45 64" stroke="#5b4227" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M53 64 Q57 59 61 64" stroke="#5b4227" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="69" rx="3.2" ry="2.4" fill="#5b4227"/>
      <path d="M44 73 Q50 81 56 73 Z" fill="#8a5236" stroke="#5b4227" stroke-width="1.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="77.5" rx="2.6" ry="1.5" fill="#ff9db5"/>
      <ellipse cx="34" cy="71" rx="3.6" ry="2.2" fill="#f3b195"/><ellipse cx="65" cy="71" rx="3.6" ry="2.2" fill="#f3b195"/>
    </svg>
  </span></span></span>

  <!-- Row 4. Cinnamoroll with striped scarf, left to right -->
  <span class="field f4"><span class="runner"><span class="sled">
    <svg viewBox="0 0 170 134" role="img" aria-label="Cinnamoroll in a blue sled">
      <g fill="#fff" opacity=".85">
        <circle cx="164" cy="126" r="5"/><circle cx="156" cy="130" r="3.4"/><circle cx="148" cy="127" r="2.4"/>
      </g>
      <!-- sled -->
      <path d="M36 104 H148 Q162 104 162 114 Q162 123 148 123 H42 Q24 123 16 110 Q10 99 20 99 Q28 99 30 104Z"
            fill="#cfe6fa" stroke="#86b3dd" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M40 115 H156" stroke="#a5c8e8" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M58 109 H136" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
      <rect x="46" y="95" width="104" height="11" rx="5.5" fill="#e8f4fe" stroke="#86b3dd" stroke-width="2"/>

      <!-- body -->
      <ellipse cx="88" cy="85" rx="18" ry="14" fill="#fff" stroke="#a9cde8" stroke-width="2.4"/>

      <!-- scarf tail trailing right -->
      <path d="M102 77 Q121 79 128 93 Q115 97 104 88 Z" fill="#9fcdf5" stroke="#6da5d8" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M111 85 L119 91 M116 82 L123 87" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M108 91 L114 94" stroke="#ffb7d3" stroke-width="2" stroke-linecap="round"/>

      <!-- long sweeping ears + head -->
      <g stroke-linejoin="round">
        <path d="M52 42 Q28 42 13 27 Q4 18 11 12 Q21 8 37 16 Q51 23 62 33 Z" fill="#fff" stroke="#a9cde8" stroke-width="2.4"/>
        <path d="M114 40 Q138 27 149 11 Q154 3 143 7 Q124 14 106 30 Z" fill="#fff" stroke="#a9cde8" stroke-width="2.4"/>
        <path d="M53 38 Q35 35 21 23" stroke="#d8e8f7" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M111 36 Q128 27 141 15" stroke="#d8e8f7" stroke-width="3" fill="none" stroke-linecap="round"/>
        <ellipse cx="82" cy="52" rx="33" ry="30" fill="#fff" stroke="#a9cde8" stroke-width="2.4"/>
        <path d="M54 42 Q58 27 74 23" stroke="#e8f3fc" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>

      <!-- scarf band (blue / white / pink stripes) -->
      <g stroke-linejoin="round">
        <path d="M61 71 Q84 86 107 69 Q109 79 102 85 Q84 94 63 81 Z" fill="#9fcdf5" stroke="#6da5d8" stroke-width="2.2"/>
        <path d="M74 79 L77 88 M88 79 L89 89" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M96 77 L99 86" stroke="#ffb7d3" stroke-width="2.2" stroke-linecap="round"/>
      </g>

      <!-- face -->
      <g>
        <ellipse cx="71" cy="52" rx="4.4" ry="5.4" fill="#6ba7e0" stroke="#4a86c2" stroke-width="1.6"/>
        <ellipse cx="93" cy="52" rx="4.4" ry="5.4" fill="#6ba7e0" stroke="#4a86c2" stroke-width="1.6"/>
        <circle cx="69.7" cy="50" r="1.5" fill="#fff"/><circle cx="91.7" cy="50" r="1.5" fill="#fff"/>
        <circle cx="72.4" cy="54" r=".8" fill="#bfe0fb"/><circle cx="94.4" cy="54" r=".8" fill="#bfe0fb"/>
        <path d="M65.5 48.5 l-3 -2 M98.5 48.5 l3 -2" stroke="#4a86c2" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="61" cy="62" rx="4" ry="2.4" fill="#ffc4d8"/><ellipse cx="103" cy="62" rx="4" ry="2.4" fill="#ffc4d8"/>
        <ellipse cx="82" cy="64" rx="2.8" ry="2.3" fill="#ff9db5" stroke="#c96f8c" stroke-width="1.3"/>
      </g>

      <!-- sled front lip + paws gripping -->
      <rect x="44" y="98" width="108" height="11" rx="5.5" fill="#cfe6fa" stroke="#86b3dd" stroke-width="2.4"/>
      <circle cx="64" cy="99" r="5.6" fill="#fff" stroke="#a9cde8" stroke-width="2.2"/>
      <circle cx="81" cy="100" r="5.6" fill="#fff" stroke="#a9cde8" stroke-width="2.2"/>
    </svg>
  </span></span></span>

</span>`;
  },
};
