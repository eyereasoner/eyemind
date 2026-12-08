import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/recovery-plans/', import.meta.url));

writeFrame(OUT, '01-checkout.svg', {
  title: 'Quill follows the closed checkout sign down to two requirements, a working catalog and a working payment service.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 87, 0.88) +
    bubble({ x: 14, y: 12, w: 242, h: 58, tx: 69, lines: ['What needs to work', 'before we can reopen?'], size: 17 }) +
    `        <path class="ln" d="M321 76 L384 52 L447 76"/>
        <circle class="inkf" cx="384" cy="52" r="4"/>
        <g>
          <rect class="peachf" x="286" y="76" width="196" height="58" rx="8"/>
          <text class="hand" x="384" y="101" text-anchor="middle" font-size="21">Checkout</text>
          <text class="hand" x="384" y="120" text-anchor="middle" font-size="15">Closed</text>
        </g>
        <path class="ln" d="M384 134 V151 H249 V169 M384 151 H518 V169"/>
        <g>
          <rect class="paperf" x="160" y="169" width="178" height="48" rx="8"/>
          <text class="hand" x="249" y="200" text-anchor="middle" font-size="20">Catalog</text>
        </g>
        <g>
          <rect class="paperf" x="429" y="169" width="178" height="48" rx="8"/>
          <text class="hand" x="518" y="200" text-anchor="middle" font-size="20">Payment</text>
        </g>\n`,
});

function ticket(x, catalog, cost, fill) {
  return `        <g transform="translate(${x} 94)">
          <rect class="${fill}" width="204" height="124" rx="7"/>
          <text class="hand" x="102" y="24" text-anchor="middle" font-size="17">${catalog}</text>
          <text class="hand" x="102" y="45" text-anchor="middle" font-size="17">+ bank backup</text>
          <path class="ln thin" d="M13 57 H191" stroke-dasharray="3 5"/>
          <text class="hand" x="102" y="81" text-anchor="middle" font-size="16">Checkout opens</text>
          <text class="hand" x="102" y="105" text-anchor="middle" font-size="17">${cost}</text>
        </g>\n`;
}

writeFrame(OUT, '02-repair-tickets.svg', {
  title: 'Mind looks at two repair tickets that both reopen checkout. Checker points to the replica and bank backup ticket because it costs less.',
  body: GROUND + character('mind', 4, 100, 0.78) + character('checker', 526, 100, 0.78) +
    bubble({ x: 14, y: 12, w: 222, h: 58, tx: 64, lines: ['Both plans work.'], size: 18 }) +
    bubble({ x: 404, y: 12, w: 222, h: 58, tx: 581, lines: ['The replica plan', 'costs less.'], size: 17 }) +
    ticket(110, 'Catalog primary', 'Higher cost', 'paperf') +
    ticket(326, 'Catalog replica', 'Lower cost', 'mintf'),
});

writeFrame(OUT, '03-risk-cycle.svg', {
  title: 'The risk cache goes dark. Mind traces a loop where payment waits for a risk check and the risk check would have to get its signal from payment.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 90, 0.88) +
    bubble({ x: 14, y: 12, w: 240, h: 58, tx: 69, lines: ['Each is waiting', 'for the other.'], size: 17 }) +
    `        <g>
          <rect class="peachf" x="153" y="170" width="162" height="48" rx="8"/>
          <text class="hand" x="234" y="190" text-anchor="middle" font-size="17">Risk cache</text>
          <text class="hand" x="234" y="207" text-anchor="middle" font-size="14">Down</text>
        </g>
        <g>
          <rect class="paperf" x="306" y="82" width="140" height="53" rx="8"/>
          <text class="hand" x="376" y="115" text-anchor="middle" font-size="19">Risk check</text>
        </g>
        <g>
          <rect class="paperf" x="483" y="163" width="140" height="53" rx="8"/>
          <text class="hand" x="553" y="196" text-anchor="middle" font-size="19">Payment</text>
        </g>
        <path class="ln" d="M446 108 H562 V156 M556 149 L562 156 L568 149
          M483 188 H387 V142 M381 149 L387 142 L393 149"/>
        <path class="ln thin" d="M234 170 V108 H299 M292 102 L299 108 L292 114" stroke-dasharray="3 6"/>
        <path class="nol" d="M254 98 L274 118 M274 98 L254 118"/>\n`,
});
