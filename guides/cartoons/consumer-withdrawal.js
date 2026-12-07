// Draw the consumer withdrawal guide's scenes.
import { fileURLToPath } from 'node:url';
import { writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/consumer-withdrawal/', import.meta.url));

// Templates in the example.
writeFrame(OUT, '03-templates.svg', {
  title: 'A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.',
  cast: ['mind'],
  height: 274,
  body: `
        <path class="ln thin" d="M20 240 L620 240" stroke-dasharray="2 9"/>
        <rect class="paperf" x="20" y="56" width="440" height="54" rx="4"/>
        <text class="hand" x="30" y="50" font-size="16">template</text>
        <rect class="hif" x="247.6" y="74" width="99.6" height="22" rx="4"/><rect class="hif" x="372.4" y="74" width="68.4" height="22" rx="4"/><text class="mono" x="40" y="90" font-size="13" textLength="397.8" lengthAdjust="spacingAndGlyphs" xml:space="preserve">the consumer withdrew from *a contract* on *a date*</text>
        <path class="ln" d="M297.4 112 L313 150 M406.59999999999997 112 L445.59999999999997 150"/>
        <rect class="paperf" x="20" y="152" width="480" height="54" rx="4" style="fill: #c7dbff"/>
        <text class="hand" x="30" y="228" font-size="16">a sentence of it</text>
        <rect class="hif" x="247.6" y="170" width="130.8" height="22" rx="4"/><rect class="hif" x="403.59999999999997" y="170" width="84" height="22" rx="4"/><text class="mono" x="40" y="186" font-size="13" textLength="444.59999999999997" lengthAdjust="spacingAndGlyphs" xml:space="preserve">the consumer withdrew from the jacket order on 2026-03-20</text>
        <use href="#mind" x="508" y="76" width="120" height="140"/>
        <path class="paperf" d="M390 4 L620 4 Q630 4 630 14 L630 40 Q630 50 620 50 L580 50 L566 80 L558 50 L390 50 Q380 50 380 40 L380 14 Q380 4 390 4 Z"/>
        <text class="hand" x="505" y="33" font-size="18" text-anchor="middle">Fill in the blanks.</text>
`,
});

// Days in the example.
writeFrame(OUT, '05-days.svg', {
  title: 'A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.',
  cast: ['mind'],
  height: 274,
  body: `
        <path class="ln thin" d="M20 240 L620 240" stroke-dasharray="2 9"/>
        <rect class="paperf" x="180" y="24" width="272" height="212" rx="4"/>
        <rect class="hif" x="180" y="24" width="272" height="30" rx="4"/>
        <text class="hand" x="316" y="46" font-size="18" text-anchor="middle">March 2026</text>
        <text class="hand" x="208" y="76" font-size="15" text-anchor="middle">Mo</text><text class="hand" x="244" y="76" font-size="15" text-anchor="middle">Tu</text><text class="hand" x="280" y="76" font-size="15" text-anchor="middle">We</text><text class="hand" x="316" y="76" font-size="15" text-anchor="middle">Th</text><text class="hand" x="352" y="76" font-size="15" text-anchor="middle">Fr</text><text class="hand" x="388" y="76" font-size="15" text-anchor="middle">Sa</text><text class="hand" x="424" y="76" font-size="15" text-anchor="middle">Su</text><text class="hand" x="424" y="106" font-size="16" text-anchor="middle">1</text><text class="hand" x="208" y="130" font-size="16" text-anchor="middle">2</text><text class="hand" x="244" y="130" font-size="16" text-anchor="middle">3</text><text class="hand" x="280" y="130" font-size="16" text-anchor="middle">4</text><text class="hand" x="316" y="130" font-size="16" text-anchor="middle">5</text><text class="hand" x="352" y="130" font-size="16" text-anchor="middle">6</text><text class="hand" x="388" y="130" font-size="16" text-anchor="middle">7</text><text class="hand" x="424" y="130" font-size="16" text-anchor="middle">8</text><text class="hand" x="208" y="154" font-size="16" text-anchor="middle">9</text><text class="hand" x="244" y="154" font-size="16" text-anchor="middle">10</text><text class="hand" x="280" y="154" font-size="16" text-anchor="middle">11</text><text class="hand" x="316" y="154" font-size="16" text-anchor="middle">12</text><text class="hand" x="352" y="154" font-size="16" text-anchor="middle">13</text><text class="hand" x="388" y="154" font-size="16" text-anchor="middle">14</text><text class="hand" x="424" y="154" font-size="16" text-anchor="middle">15</text><text class="hand" x="208" y="178" font-size="16" text-anchor="middle">16</text><text class="hand" x="244" y="178" font-size="16" text-anchor="middle">17</text><text class="hand" x="280" y="178" font-size="16" text-anchor="middle">18</text><text class="hand" x="316" y="178" font-size="16" text-anchor="middle">19</text><text class="hand" x="352" y="178" font-size="16" text-anchor="middle">20</text><text class="hand" x="388" y="178" font-size="16" text-anchor="middle">21</text><text class="hand" x="424" y="178" font-size="16" text-anchor="middle">22</text><text class="hand" x="208" y="202" font-size="16" text-anchor="middle">23</text><text class="hand" x="244" y="202" font-size="16" text-anchor="middle">24</text><text class="hand" x="280" y="202" font-size="16" text-anchor="middle">25</text><text class="hand" x="316" y="202" font-size="16" text-anchor="middle">26</text><text class="hand" x="352" y="202" font-size="16" text-anchor="middle">27</text><text class="hand" x="388" y="202" font-size="16" text-anchor="middle">28</text><text class="hand" x="424" y="202" font-size="16" text-anchor="middle">29</text><text class="hand" x="208" y="226" font-size="16" text-anchor="middle">30</text><text class="hand" x="244" y="226" font-size="16" text-anchor="middle">31</text>
        <circle cx="280" cy="124" r="12" fill="none" stroke-width="4" stroke="#2563eb"/><circle cx="280" cy="172" r="12" fill="none" stroke-width="4" stroke="#16a34a"/><circle cx="352" cy="172" r="12" fill="none" stroke-width="4" stroke="#dc2626"/>
        <circle cx="24" cy="84" r="10" fill="none" stroke-width="4" stroke="#2563eb"/><text class="hand" x="42" y="90" font-size="16">delivered</text>
        <circle cx="24" cy="120" r="10" fill="none" stroke-width="4" stroke="#16a34a"/><text class="handok" x="42" y="126" font-size="16">last day,</text><text class="handok" x="42" y="146" font-size="16">14 days later</text>
        <circle cx="24" cy="176" r="10" fill="none" stroke-width="4" stroke="#dc2626"/><text class="handno" x="42" y="182" font-size="16">Ben withdrew:</text><text class="handno" x="42" y="202" font-size="16">too late</text>
        <use href="#mind" x="510" y="110" width="110" height="128"/>
        <path class="paperf" d="M468 10 L626 10 Q636 10 636 20 L636 70 Q636 80 626 80 L574 80 L560 114 L552 80 L468 80 Q458 80 458 70 L458 20 Q458 10 468 10 Z"/>
        <text class="hand" x="547" y="50.333333333333336" font-size="16" text-anchor="middle"></text>
        <text class="hand" x="547" y="38" font-size="16" text-anchor="middle">14 days after</text>
        <text class="hand" x="547" y="60" font-size="16" text-anchor="middle">the 4th is the 18th.</text>
`,
});

// Scenarios in the example.
writeFrame(OUT, '06-scenarios.svg', {
  title: 'Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.',
  cast: ['quill', 'mind'],
  height: 274,
  body: `
        <path class="ln thin" d="M20 240 L620 240" stroke-dasharray="2 9"/>
        <use href="#quill" x="20" y="90" width="130" height="152"/>
        <rect fill="#f3d697" stroke="#1d2a44" stroke-width="3" stroke-linejoin="round" x="150" y="40" width="310" height="190" rx="6"/>
        <rect class="paperf" x="164" y="62" width="282" height="156" rx="3"/>
        <rect class="inkf" x="270" y="30" width="70" height="20" rx="4"/>
        <text class="hand" x="178" y="88" font-size="18">scenario web shop</text>
        <path class="okl" d="M180 112 L188 120 L202 104"/><text class="hand" x="212" y="120" font-size="16">periods: as expected</text>
        <path class="okl" d="M180 140 L188 148 L202 132"/><text class="hand" x="212" y="148" font-size="16">valid: as expected</text>
        <path class="okl" d="M180 168 L188 176 L202 160"/><text class="hand" x="212" y="176" font-size="16">late: as expected</text>
        <path class="nol" d="M182 190 L200 206 M200 190 L182 206"/><text class="handno" x="212" y="204" font-size="16">withheld: not as expected</text>
        <path class="ln" d="M508 172 L462 192"/>
        <use href="#mind" x="480" y="98" width="130" height="152"/>
        <path class="paperf" d="M466 14 L626 14 Q636 14 636 24 L636 68 Q636 78 626 78 L554 78 L540 102 L532 78 L466 78 Q456 78 456 68 L456 24 Q456 14 466 14 Z"/>
        <text class="hand" x="546" y="52" font-size="18" text-anchor="middle"></text>
        <text class="hand" x="546" y="42" font-size="15" text-anchor="middle">One answer changed.</text>
        <text class="hand" x="546" y="64" font-size="15" text-anchor="middle">Look here.</text>
`,
});
