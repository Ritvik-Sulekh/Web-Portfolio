// components/peekaboo-maid/peekaboo-maid.html.js
//
// The peek-a-boo maid on the index Portfolio stage. Ported from
// ~/Documents/animation/peekaboo-maid.html (the approved point-6 port):
// the drawing is art, so its palette stays literal here and is covered by
// the dated R2 exemption in build/budget.js, scoped to this file and
// snow-day.html.js only. Every colour the STYLESHEET owns routes through
// tokens instead (peekaboo-maid.css).
//
// Shape: .maidzone occupies the stage's right-hand slot; the maid sits at
// right:100% (hidden behind the card, z-index below it) and steps into the
// slot on the 9s loop. Floaties, sparks and grain paint OVER the card
// (z-index 8/9) exactly as the prototype did over its scene.

export const PeekabooMaid = {
  html() {
    return `<span class="maidzone" aria-hidden="true">
  <span class="maid">
      <svg viewBox="0 0 240 460" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="blond" x1=".2" y1="0" x2=".8" y2="1">
            <stop offset="0" stop-color="#fdf0c8"/>
            <stop offset=".35" stop-color="#f3d994"/>
            <stop offset=".7" stop-color="#e2bd6d"/>
            <stop offset="1" stop-color="#c99b45"/>
          </linearGradient>
          <linearGradient id="blondDark" x1=".2" y1="0" x2=".8" y2="1">
            <stop offset="0" stop-color="#f0d692"/>
            <stop offset=".55" stop-color="#d8ae5f"/>
            <stop offset="1" stop-color="#b98c3a"/>
          </linearGradient>
          <linearGradient id="skin" x1=".3" y1="0" x2=".7" y2="1">
            <stop offset="0" stop-color="#ffeadd"/>
            <stop offset=".55" stop-color="#fbdbc6"/>
            <stop offset="1" stop-color="#eebfa5"/>
          </linearGradient>
          <linearGradient id="skinShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#b97a5e" stop-opacity=".5"/>
            <stop offset="1" stop-color="#b97a5e" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="blush" cx=".5" cy=".5" r=".5">
            <stop offset="0" stop-color="#f78ba2" stop-opacity=".55"/>
            <stop offset=".6" stop-color="#f78ba2" stop-opacity=".2"/>
            <stop offset="1" stop-color="#f78ba2" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="red" x1=".15" y1="0" x2=".85" y2="1">
            <stop offset="0" stop-color="#f05a63"/>
            <stop offset=".35" stop-color="#d92a41"/>
            <stop offset=".75" stop-color="#b01730"/>
            <stop offset="1" stop-color="#8c0f26"/>
          </linearGradient>
          <linearGradient id="green" x1=".15" y1="0" x2=".85" y2="1">
            <stop offset="0" stop-color="#4fc08a"/>
            <stop offset=".45" stop-color="#2b9d6c"/>
            <stop offset="1" stop-color="#0e6044"/>
          </linearGradient>
          <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#4b5da8"/>
            <stop offset="1" stop-color="#1b2557"/>
          </linearGradient>
          <linearGradient id="whiteFrill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff"/>
            <stop offset="1" stop-color="#ece4ee"/>
          </linearGradient>
          <linearGradient id="sclera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#d9ccd5"/>
            <stop offset=".42" stop-color="#fdfbff"/>
            <stop offset="1" stop-color="#ffffff"/>
          </linearGradient>
          <radialGradient id="iris" cx=".42" cy=".34" r=".72">
            <stop offset="0" stop-color="#b6f5da"/>
            <stop offset=".32" stop-color="#63cfa4"/>
            <stop offset=".68" stop-color="#25936b"/>
            <stop offset="1" stop-color="#0a4a33"/>
          </radialGradient>
          <linearGradient id="lip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#e0798a"/>
            <stop offset="1" stop-color="#c4556c"/>
          </linearGradient>
          <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fffbe8" stop-opacity=".9"/>
            <stop offset="1" stop-color="#fffbe8" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff"/>
            <stop offset=".45" stop-color="#eeeaf2"/>
            <stop offset="1" stop-color="#cfc9d9"/>
          </linearGradient>
          <g id="bow">
            <path d="M0 0 C -9 -8 -20 -6 -20 2 C -20 10 -9 11 0 0 Z" fill="currentColor"/>
            <path d="M0 0 C 9 -8 20 -6 20 2 C 20 10 9 11 0 0 Z" fill="currentColor"/>
            <path d="M-2 1 C -7 -2 -13 -1 -15 2 C -11 5 -5 4 -2 1 Z" fill="#ffffff" opacity=".2"/>
            <circle cx="0" cy="2" r="4" fill="rgba(255,255,255,.3)"/>
          </g>
        </defs>

        <!-- ahoge -->
        <path d="M 118 32 C 112 12 100 2 84 6 C 95 10 104 20 107 33 Z" fill="url(#blondDark)"/>

        <!-- hair behind -->
        <path d="M 120 24 C 88 24 70 46 70 78 C 70 104 74 128 84 150 L 156 150 C 166 128 170 104 170 78 C 170 46 152 24 120 24 Z" fill="url(#blondDark)"/>
        <path d="M 120 32 C 98 32 84 50 84 74 C 84 96 88 118 96 138 L 144 138 C 152 118 156 96 156 74 C 156 50 142 32 120 32 Z" fill="#8d6526" opacity=".18"/>
        <path d="M 78 62 C 84 40 100 28 120 28 C 140 28 156 40 162 62 C 150 48 136 42 120 42 C 104 42 90 48 78 62 Z" fill="url(#sheen)" opacity=".55"/>

        <g>
          <circle cx="166" cy="50" r="13" fill="url(#blondDark)"/>
          <path d="M 156 44 q 10 6 20 0 M 156 53 q 10 6 20 0" stroke="#b0822f" stroke-width="2.2" fill="none" opacity=".7"/>
          <path d="M 158 40 q 8 -3 16 0" stroke="#ffe9b8" stroke-width="2" fill="none" opacity=".6"/>
        </g>
        <g>
          <path d="M 144 122 C 158 124 168 134 171 150 L 158 152 C 156 140 150 132 141 130 Z" fill="url(#blue)"/>
          <path d="M 146 126 C 156 130 164 138 167 148" stroke="#8f9ede" stroke-width="1.6" fill="none" opacity=".5"/>
          <circle cx="145" cy="124" r="5.5" fill="#3b4c92"/>
        </g>

        <!-- neck -->
        <path d="M 108 116 h 24 v 50 h -24 z" fill="url(#skin)"/>
        <path d="M 108 116 q 12 14 24 0 v 16 q -12 10 -24 0 z" fill="url(#skinShade)"/>
        <path d="M 112 150 h 16" stroke="#d69b7f" stroke-width="1.6" opacity=".35"/>

        <!-- legs + socks + shoes -->
        <path d="M 101 318 C 100 340 100 362 100 382 L 113 382 C 113 362 114 340 114 318 Z" fill="url(#skin)"/>
        <path d="M 126 318 C 126 340 127 362 127 382 L 140 382 C 140 362 140 340 139 318 Z" fill="url(#skin)"/>
        <path d="M 101 318 C 100 340 100 362 100 382 L 106 382 C 106 362 107 340 107 318 Z" fill="#c98a6c" opacity=".16"/>
        <path d="M 126 318 C 126 340 127 362 127 382 L 133 382 C 133 362 133 340 133 318 Z" fill="#c98a6c" opacity=".16"/>
        <rect x="97" y="372" width="19" height="40" rx="8" fill="url(#whiteFrill)"/>
        <rect x="124" y="372" width="19" height="40" rx="8" fill="url(#whiteFrill)"/>
        <path d="M 97 380 h 19 M 124 380 h 19" stroke="#ddd5e2" stroke-width="2.4"/>
        <path d="M 98 373 h 17 M 125 373 h 17" stroke="#ffffff" stroke-width="1.6" opacity=".9"/>
        <path d="M 97 405 q 9.5 6 19 0 M 124 405 q 9.5 6 19 0" fill="none" stroke="#e2dbe8" stroke-width="1.8" opacity=".9"/>
        <path d="M 94 408 C 94 404 97 402 101 402 L 116 402 C 120 402 122 405 122 409 L 122 424 C 122 428 120 430 116 430 L 99 430 C 96 430 94 428 94 424 Z" fill="#3a2f37"/>
        <path d="M 122 408 C 122 404 125 402 129 402 L 143 402 C 147 402 149 405 149 409 L 149 424 C 149 428 147 430 143 430 L 127 430 C 124 430 122 428 122 424 Z" fill="#3a2f37"/>
        <path d="M 97 411 C 100 407 110 406 114 408" stroke="#6f5c69" stroke-width="2" fill="none" opacity=".75"/>
        <path d="M 125 411 C 128 407 138 406 142 408" stroke="#6f5c69" stroke-width="2" fill="none" opacity=".75"/>
        <path d="M 94 423 h 28 M 122 423 h 27" stroke="#211a20" stroke-width="2.6" opacity=".85"/>

        <!-- white USB-C cable tail -->
        <g class="cable">
          <path d="M 158 334 C 198 344 226 322 221 292 C 219 276 208 266 197 261"
                fill="none" stroke="#c9c2d4" stroke-width="14" stroke-linecap="round" opacity=".55"/>
          <path d="M 158 334 C 198 344 226 322 221 292 C 219 276 208 266 197 261"
                fill="none" stroke="#fbfaff" stroke-width="10" stroke-linecap="round"/>
          <path d="M 168 330 C 196 336 216 320 213 298" fill="none" stroke="#ffffff" stroke-width="2.8"
                stroke-linecap="round" opacity=".95"/>
          <g transform="translate(196,259) rotate(-16)">
            <rect x="-7.5" y="-26" width="15" height="27" rx="7.5" fill="url(#metal)" stroke="#b9b2c6" stroke-width="1.4"/>
            <rect x="-5" y="-22.5" width="10" height="6.5" rx="3.2" fill="#a9a2b8"/>
            <rect x="-7.5" y="-4" width="15" height="5.5" rx="2.7" fill="#ffffff" stroke="#d6cfe0" stroke-width="1"/>
          </g>
        </g>

        <!-- skirt -->
        <path d="M 94 244 C 82 282 70 318 64 340 L 176 340 C 170 318 158 282 146 244 Z" fill="url(#red)"/>
        <path d="M 118 248 C 120 286 120 314 118 340 L 152 340 C 154 314 154 286 146 248 Z" fill="#7c0d1f" opacity=".16"/>
        <path d="M 104 252 C 96 286 88 316 82 338" stroke="#ff97a3" stroke-width="4" fill="none" opacity=".18" stroke-linecap="round"/>
        <path d="M 108 250 L 92 340 M 120 250 L 120 340 M 132 250 L 148 340"
              stroke="#7c0d1f" stroke-width="3" opacity=".22" fill="none"/>
        <path d="M 94 244 C 86 270 76 300 68 330" stroke="#ffb3bc" stroke-width="2.4" fill="none" opacity=".22"/>
        <path d="M 64 338 q 8 12 16 0 q 8 12 16 0 q 8 12 16 0 q 8 12 16 0 q 8 12 16 0 q 8 12 16 0 q 8 12 16 0"
              fill="none" stroke="#fbf7fb" stroke-width="6" stroke-linecap="round"/>
        <path d="M 64 344 q 8 8 16 0 q 8 8 16 0 q 8 8 16 0 q 8 8 16 0 q 8 8 16 0 q 8 8 16 0 q 8 8 16 0"
              fill="none" stroke="#c9b6c4" stroke-width="2" stroke-linecap="round" opacity=".5"/>

        <!-- apron skirt -->
        <path d="M 106 242 L 134 242 L 152 332 L 88 332 Z" fill="url(#green)"/>
        <path d="M 128 244 L 138 244 L 150 330 L 138 330 Z" fill="#0a4a33" opacity=".18"/>
        <path d="M 112 248 C 106 282 100 310 96 328" stroke="#9be7c0" stroke-width="3.4" fill="none" opacity=".22"/>
        <path d="M 106 242 L 88 332 M 134 242 L 152 332" stroke="#fbf7fb" stroke-width="4" opacity=".92"/>
        <path d="M 90 330 q 8 9 16 0 q 8 9 16 0 q 8 9 16 0 q 8 9 16 0"
              fill="none" stroke="#fbf7fb" stroke-width="4" stroke-linecap="round" opacity=".92"/>
        <path d="M 100 246 q 14 6 30 0" stroke="#0a4a33" stroke-width="3" fill="none" opacity=".2"/>

        <!-- bodice -->
        <path d="M 98 158 C 88 162 82 172 80 186 L 94 246 L 146 246 L 160 186 C 158 172 152 162 142 158 Z" fill="url(#red)"/>
        <path d="M 132 160 C 146 166 154 174 158 188 L 146 246 L 128 246 Z" fill="#7c0d1f" opacity=".22"/>
        <path d="M 96 166 C 90 176 86 184 84 194" stroke="#ffb3bc" stroke-width="2.6" fill="none" opacity=".25"/>
        <path d="M 108 214 q 12 7 24 0" stroke="#7c0d1f" stroke-width="2.6" fill="none" opacity=".18"/>

        <!-- apron bib -->
        <path d="M 104 188 L 136 188 L 140 242 L 100 242 Z" fill="url(#green)"/>
        <path d="M 128 190 L 134 190 L 138 240 L 130 240 Z" fill="#0a4a33" opacity=".18"/>
        <path d="M 104 188 L 100 242 M 136 188 L 140 242" stroke="#fbf7fb" stroke-width="3.2" opacity=".92"/>
        <path d="M 104 187 q 8 -7 16 0 q 8 7 16 0" fill="none" stroke="#fbf7fb" stroke-width="3.6" stroke-linecap="round"/>

        <!-- waist ribbon -->
        <rect x="92" y="238" width="56" height="9" rx="4" fill="#8e0f24"/>
        <rect x="92" y="238" width="56" height="3.5" rx="1.8" fill="#e0526a" opacity=".55"/>
        <use href="#bow" transform="translate(120,242) scale(.56)" color="#b8162d"/>

        <!-- collar -->
        <path d="M 100 154 C 106 170 134 170 140 154 C 137 176 103 176 100 154 Z" fill="url(#whiteFrill)"/>
        <path d="M 100 154 C 106 170 134 170 140 154 C 137 158 106 158 100 154 Z" fill="#cfc3d4" opacity=".35"/>
        <circle cx="110" cy="165" r="4.6" fill="#fff"/>
        <circle cx="120" cy="168" r="4.6" fill="#fff"/>
        <circle cx="130" cy="165" r="4.6" fill="#fff"/>

        <!-- sleeves -->
        <ellipse cx="82" cy="176" rx="23" ry="21" fill="url(#red)"/>
        <ellipse cx="158" cy="176" rx="23" ry="21" fill="url(#red)"/>
        <path d="M 82 156 C 92 156 101 164 103 176 C 103 186 96 194 84 196 C 90 184 90 168 82 156 Z" fill="#ffb3bc" opacity=".18"/>
        <path d="M 158 156 C 168 156 177 164 179 176 C 179 186 172 194 160 196 C 166 184 166 168 158 156 Z" fill="#ffb3bc" opacity=".18"/>
        <path d="M 62 190 C 72 198 94 198 102 188" fill="none" stroke="#7c0d1f" stroke-width="3" opacity=".25"/>
        <ellipse cx="82" cy="194" rx="17" ry="6" fill="url(#whiteFrill)"/>
        <ellipse cx="158" cy="194" rx="17" ry="6" fill="url(#whiteFrill)"/>
        <path d="M 66 192 q 16 8 32 0" fill="none" stroke="#cfc3d4" stroke-width="2" opacity=".55"/>
        <path d="M 142 192 q 16 8 32 0" fill="none" stroke="#cfc3d4" stroke-width="2" opacity=".55"/>

        <!-- left arm, hand on hip -->
        <path d="M 84 190 C 68 202 62 222 74 238" stroke="url(#skin)" stroke-width="15" fill="none" stroke-linecap="round"/>
        <path d="M 84 192 C 70 204 66 220 76 234" stroke="#c98a6c" stroke-width="4" fill="none" stroke-linecap="round" opacity=".18"/>
        <circle cx="82" cy="243" r="8.5" fill="url(#skin)"/>
        <path d="M 77 246 q 5 4 10 0" stroke="#d69b7f" stroke-width="1.6" fill="none" opacity=".5"/>

        <!-- waving arm -->
        <g class="wave-arm">
          <path d="M 158 190 C 176 176 186 150 189 126" stroke="url(#skin)" stroke-width="15" fill="none" stroke-linecap="round"/>
          <path d="M 162 192 C 178 178 188 152 190 128" stroke="#c98a6c" stroke-width="4" fill="none" stroke-linecap="round" opacity=".16"/>
          <circle cx="190" cy="114" r="11" fill="url(#skin)"/>
          <path d="M 183 106 l -4 -8 M 190 103 l 0 -9 M 197 106 l 4 -8" stroke="#e9ab8b" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="190" cy="116" r="3.6" fill="#ffe3d2" opacity=".7"/>
        </g>

        <g class="head">
          <!-- face -->
          <ellipse cx="120" cy="86" rx="40" ry="44" fill="url(#skin)"/>
          <path d="M 86 108 C 90 128 108 138 120 138 C 134 138 150 128 154 108 C 150 122 136 130 120 130 C 104 130 90 122 86 108 Z" fill="#c98a6c" opacity=".14"/>
          <path d="M 82 72 C 96 88 144 88 158 72 L 158 62 C 144 78 96 78 82 62 Z" fill="#b97a5e" opacity=".2"/>

          <!-- blush -->
          <ellipse cx="90" cy="106" rx="13" ry="8" fill="url(#blush)"/>
          <ellipse cx="150" cy="106" rx="13" ry="8" fill="url(#blush)"/>

          <!-- nose + mouth -->
          <ellipse cx="120.8" cy="107" rx="2.6" ry="1.8" fill="#d69b7f" opacity=".45"/>
          <path d="M 119 103.4 q 2.4 3 0 4.4" stroke="#d69b7f" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".75"/>
          <path d="M 114 112 Q 120 108.5 126 112 Q 120 120 114 112 Z" fill="url(#lip)"/>
          <path d="M 115.5 112.6 q 4.5 -2 9 0" stroke="#ffffff" stroke-width="1.1" fill="none" opacity=".55" stroke-linecap="round"/>
          <path d="M 113 110.5 q 7 -3 14 0" stroke="#b8566a" stroke-width="1.2" fill="none" opacity=".4" stroke-linecap="round"/>

          <!-- eyes -->
          <g class="eyes">
            <!-- left -->
            <ellipse cx="103" cy="96" rx="11.5" ry="13.5" fill="url(#sclera)"/>
            <g class="pupils">
              <circle cx="103" cy="97" r="8.8" fill="url(#iris)"/>
              <circle cx="137" cy="97" r="8.8" fill="url(#iris)"/>
              <circle cx="103" cy="97" r="8.8" fill="none" stroke="#083a28" stroke-width="1.2" opacity=".45"/>
              <circle cx="137" cy="97" r="8.8" fill="none" stroke="#083a28" stroke-width="1.2" opacity=".45"/>
              <circle cx="103" cy="98" r="3.9" fill="#0b1712"/>
              <circle cx="137" cy="98" r="3.9" fill="#0b1712"/>
              <circle cx="99.4" cy="92.2" r="3.1" fill="#ffffff" opacity=".96"/>
              <circle cx="133.4" cy="92.2" r="3.1" fill="#ffffff" opacity=".96"/>
              <circle cx="106.6" cy="102" r="1.6" fill="#ffffff" opacity=".75"/>
              <circle cx="140.6" cy="102" r="1.6" fill="#ffffff" opacity=".75"/>
            </g>
            <path d="M 92.4 90.4 C 96 84 110 84 113.6 90.4 C 109.6 87 96.4 87 92.4 90.4 Z" fill="#3a2a24" opacity=".4"/>
            <path d="M 125.4 90.4 C 129 84 143 84 146.6 90.4 C 142.6 87 129.4 87 125.4 90.4 Z" fill="#3a2a24" opacity=".4"/>
            <path d="M 91 91.5 C 93.6 82.4 112.4 82.4 115 91.5 C 112.8 85.6 108.8 82.8 103 82.8 C 97.2 82.8 93.2 85.6 91 91.5 Z" fill="#5a3e30"/>
            <path d="M 124 91.5 C 126.6 82.4 145.4 82.4 148 91.5 C 145.8 85.6 141.8 82.8 136 82.8 C 130.2 82.8 126.2 85.6 124 91.5 Z" fill="#5a3e30"/>
            <path d="M 114 89.4 l 3.6 -1.6 l -0.9 3.2 Z" fill="#5a3e30"/>
            <path d="M 147.4 89.4 l 3.6 -1.6 l -0.9 3.2 Z" fill="#5a3e30"/>
            <path d="M 94 106.4 C 98 110 108 110 112 106.4" stroke="#8a5f45" stroke-width="1.2" fill="none" opacity=".38" stroke-linecap="round"/>
            <path d="M 127 106.4 C 131 110 141 110 145 106.4" stroke="#8a5f45" stroke-width="1.2" fill="none" opacity=".38" stroke-linecap="round"/>
          </g>

          <!-- brows -->
          <path d="M 91 75 Q 101 69.5 112 74" stroke="#bf9652" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M 128 74 Q 139 69.5 149 75" stroke="#bf9652" stroke-width="2.6" fill="none" stroke-linecap="round"/>

          <!-- side locks -->
          <path d="M 80 62 C 62 88 56 130 60 172 C 62 188 72 194 79 186 C 68 152 70 104 88 74 Z" fill="url(#blond)"/>
          <path d="M 160 62 C 178 88 184 130 180 172 C 178 188 168 194 161 186 C 172 152 170 104 152 74 Z" fill="url(#blond)"/>
          <path d="M 78 78 C 68 106 66 146 70 178" stroke="#c39546" stroke-width="2.2" fill="none" opacity=".35"/>
          <path d="M 84 76 C 74 108 72 148 76 180" stroke="#fdf0c8" stroke-width="2.4" fill="none" opacity=".45"/>
          <path d="M 162 78 C 172 106 174 146 170 178" stroke="#c39546" stroke-width="2.2" fill="none" opacity=".35"/>
          <path d="M 156 76 C 166 108 168 148 164 180" stroke="#fdf0c8" stroke-width="2.4" fill="none" opacity=".45"/>
          <path d="M 80 62 C 74 74 72 86 73 98" stroke="#8d6526" stroke-width="3" fill="none" opacity=".22"/>
          <path d="M 160 62 C 166 74 168 86 167 98" stroke="#8d6526" stroke-width="3" fill="none" opacity=".22"/>

          <!-- fringe -->
          <path d="M 80 82 C 80 46 96 24 120 24 C 144 24 160 46 160 82 C 152 66 144 56 134 50 C 130 60 126 68 122 74 C 121 64 120 52 120 42 C 120 52 118 64 116 74 C 112 68 108 60 104 50 C 94 56 86 66 80 82 Z" fill="url(#blond)"/>
          <path d="M 120 26 C 136 28 150 40 156 60 C 152 44 140 32 124 30 Z" fill="url(#sheen)" opacity=".55"/>
          <path d="M 98 42 C 90 52 84 64 81 76" stroke="#fbeec4" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".55"/>
          <path d="M 142 42 C 150 52 156 64 159 76" stroke="#fbeec4" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".55"/>
          <path d="M 111 46 C 106 56 102 66 100 74" stroke="#c39546" stroke-width="2" fill="none" opacity=".4"/>
          <path d="M 129 46 C 134 56 138 66 140 74" stroke="#c39546" stroke-width="2" fill="none" opacity=".4"/>
          <path d="M 120 30 v 13" stroke="#c99b45" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>

          <!-- maid headband -->
          <path d="M 88 59 C 94 35 106 25 120 25 C 134 25 146 35 152 59" stroke="#b9aec4" stroke-width="10" fill="none" stroke-linecap="round" opacity=".35"/>
          <path d="M 88 56 C 94 32 106 22 120 22 C 134 22 146 32 152 56" stroke="url(#whiteFrill)" stroke-width="10" fill="none" stroke-linecap="round"/>
          <path d="M 90 50 C 96 32 107 24 120 24" stroke="#ffffff" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/>
          <g fill="#ffffff">
            <circle cx="92" cy="48" r="5.5"/>
            <circle cx="98" cy="37" r="5.5"/>
            <circle cx="108" cy="28" r="5.5"/>
            <circle cx="120" cy="24" r="5.5"/>
            <circle cx="132" cy="28" r="5.5"/>
            <circle cx="142" cy="37" r="5.5"/>
            <circle cx="148" cy="48" r="5.5"/>
          </g>
          <g fill="#cdc2d6" opacity=".55">
            <circle cx="93.5" cy="51" r="2"/>
            <circle cx="100" cy="40" r="2"/>
            <circle cx="110" cy="31" r="2"/>
            <circle cx="120" cy="27" r="2"/>
            <circle cx="130" cy="31" r="2"/>
            <circle cx="140" cy="40" r="2"/>
            <circle cx="146.5" cy="51" r="2"/>
          </g>
          <use href="#bow" transform="translate(149,58) scale(.5) rotate(8)" color="#c8203a"/>
        </g>
      </svg>
  </span>
  <span class="maid__glow"></span>
  <span class="maid__floor"></span>
</span>
<span class="maid__floaties" aria-hidden="true">
  <i style="left:8%; animation-delay:-2s; font-size:20px;">♥</i>
  <i style="left:22%; animation-delay:-7s; font-size:14px;">♥</i>
  <i style="left:41%; animation-delay:-11s; font-size:18px;">♥</i>
  <i style="left:63%; animation-delay:-4s; font-size:12px;">♥</i>
  <i style="left:78%; animation-delay:-9s; font-size:22px;">♥</i>
  <i style="left:92%; animation-delay:-6s; font-size:15px;">♥</i>
</span>
<span class="maid__sparks" aria-hidden="true">
  <span class="maid-spark" style="left:8.3%; top:25.9%; animation-delay:-1s;"></span>
  <span class="maid-spark" style="left:91.7%; top:20.7%; animation-delay:-2.4s;"></span>
  <span class="maid-spark" style="left:34.7%; top:10.3%; animation-delay:-3.1s;"></span>
  <span class="maid-spark" style="left:93.3%; top:69%; animation-delay:-1.7s;"></span>
  <span class="maid-spark" style="left:66.7%; top:12.1%; animation-delay:-3.6s;"></span>
</span>
<span class="maid__grain" aria-hidden="true"></span>`;
  },
};
