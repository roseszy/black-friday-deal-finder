// HTML for each page, built from the deal data. Every value is escaped before
// it goes into the page. Prices are shown exactly as the sources showed them;
// the discount is computed from the two prices, so the numbers always add up.

import { CHECKED_LABEL } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => (Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`);
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saveAmount = (d) => d.was - d.price;

const VERDICT_LABEL = {
  'new-low': 'New low',
  strong: 'Strong price',
  routine: 'Routine sale',
};

export function verdictChip(d) {
  return `<span class="verdict verdict-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>`;
}

// Price-history chart: a small inline SVG line chart drawn from a deal's
// historyPoints [{d: label, p: price}]. Pure SVG, no library, no network.
// The chart's last point is always the deal's current price.
export function historyChart(points) {
  if (!points || points.length < 3) return "";
  const w = 320, h = 92, padL = 6, padR = 6, padT = 18, padB = 20;
  const prices = points.map((pt) => pt.p);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = max - min || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const y = (p) => padT + (1 - (p - min) / span) * (h - padT - padB);
  const line = points.map((pt, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(pt.p).toFixed(1)}`).join(" ");
  const dots = points.map((pt, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(pt.p).toFixed(1)}" r="3.5" />`).join("");
  const anchor = (i) => (i === 0 ? "start" : i === points.length - 1 ? "end" : "middle");
  const dates = points.map((pt, i) => `<text x="${x(i).toFixed(1)}" y="${h - 6}" text-anchor="${anchor(i)}" class="chart-date">${escape(pt.d)}</text>`).join("");
  const values = points.map((pt, i) => `<text x="${x(i).toFixed(1)}" y="${(y(pt.p) - 8).toFixed(1)}" text-anchor="${anchor(i)}" class="chart-value">${usd(pt.p)}</text>`).join("");
  return `<svg class="history-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Price history chart"><path d="${line}" />${dots}${dates}${values}</svg>`;
}

// Quick-filter links above the list. Plain hash links using the filters the
// list already understands (verdict / mindiscount / category) — no router
// change needed.
export function quickLinks() {
  return `<p class="quick-links">
    <a href="#/?verdict=new-low">New lows</a>
    <a href="#/?mindiscount=50">50% off or more</a>
    <a href="#/?verdict=routine">Routine sales — the traps</a>
    <a href="#/?category=Smartphones">Smartphones</a>
  </p>`;
}

export function checkedShort(iso) {
  const date = new Date(iso);
  const text = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Makassar',
  }).format(date);
  return `${text} WITA`;
}

function dealRow(d) {
  return `<li class="deal-row">
  <div>
    <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
    <div class="deal-meta"><span class="store-pill">${escape(d.store)}</span>${escape(d.category)}</div>
  </div>
  ${verdictChip(d)}
  <div class="price-block">
    <div class="price-now">${usd(d.price)}</div>
    <div class="price-was"><s>${usd(d.was)}</s> usual</div>
  </div>
  <div class="discount-block">
    <span class="discount-pct">${percentOff(d)}% off</span>
    <span class="discount-save">save ${usd(saveAmount(d))}</span>
  </div>
  <a class="deal-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a>
  <div class="checked-line">Checked ${checkedShort(d.checked)} &middot; read in ${escape(d.source)}</div>
</li>`;
}

export function listRows(shown) {
  if (shown.length === 0) {
    return `<li class="empty"><strong>No deal matches.</strong><br>Try a wider search, another category, or a smaller discount.</li>`;
  }
  return shown.map(dealRow).join('');
}

export function listPage(shown) {
  return `${quickLinks()}<ul class="deals">${listRows(shown)}</ul>`;
}

export function dealPage(d, similar) {
  const compare =
    d.alsoAt && d.alsoAt.length > 0
      ? `<section class="store-compare">
  <h2>Same product at other stores</h2>
  <table>
    <tr><th>Store</th><th>Price</th></tr>
    <tr><td>${escape(d.store)}</td><td><strong>${usd(d.price)}</strong></td></tr>
    ${d.alsoAt.map((a) => `<tr><td>${escape(a.store)}</td><td>${usd(a.price)}</td></tr>`).join('')}
  </table>
</section>`
      : '';
  const similarBlock =
    similar.length > 0
      ? `<section class="similar"><h2>More ${escape(d.category)} deals</h2><ul class="deals">${similar.map(dealRow).join('')}</ul></section>`
      : '';
  return `<p><a class="back-link" href="#/">&larr; All deals</a></p>
<article class="deal-detail">
  <h1>${escape(d.title)}</h1>
  <div class="deal-meta"><span class="store-pill">${escape(d.store)}</span>${escape(d.category)}</div>
  <dl class="detail-grid">
    <div>
      <dt>Sale price</dt>
      <dd class="detail-price">${usd(d.price)} <span class="was"><s>${usd(d.was)}</s> usual</span></dd>
    </div>
    <div>
      <dt>Discount</dt>
      <dd class="detail-price">${percentOff(d)}% off <span class="was">— you save ${usd(saveAmount(d))}</span></dd>
    </div>
    <div>
      <dt>Checked</dt>
      <dd>${checkedShort(d.checked)}</dd>
    </div>
    <div>
      <dt>Read in</dt>
      <dd>${escape(d.source)}</dd>
    </div>
    ${d.history ? `<div>
      <dt>Price history</dt>
      <dd class="history">${escape(d.history)}</dd>
    </div>` : ''}
    ${d.historyPoints ? `<div>
      <dt>Price history chart</dt>
      <dd>${historyChart(d.historyPoints)}<p class="chart-note">Prices over time; the axis is trimmed to the range shown. Last point is today's price.</p></dd>
    </div>` : ''}
  </dl>
  <div class="verdict-box">
    <h2>${verdictChip(d)}</h2>
    <p>${escape(d.evidence)}</p>
    ${d.note ? `<p><strong>Note:</strong> ${escape(d.note)}</p>` : ''}
  </div>
  <p><a class="deal-link" href="${escape(d.url)}" target="_blank" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
  ${compare}
</article>
${similarBlock}`;
}

export function aboutPage() {
  return `<article class="about">
  <h1>How we check</h1>
  <p>Deal Scout lists Black Friday and Cyber Monday deals that its maker found and
  read on <strong>27–28 November 2026 (WITA)</strong>. The first round of checks ran
  on Black Friday evening (27 Nov); a second round on the morning of 28 November
  added 62 more deals — including two new categories, Smartphones and Automotive —
  and re-checked a few prices that had moved overnight. Every deal on this page was
  read on one of those two days, from a live Black Friday roundup or a store page
  that names the store. Each deal shows when its price was read and where, so you
  can check it yourself.</p>
  <h2>How a deal gets its verdict</h2>
  <ul>
    <li><strong>New low</strong> — a source says this is the lowest price it has ever seen.</li>
    <li><strong>Strong price</strong> — a deep cut, or a big cash saving, against the usual price.</li>
    <li><strong>Routine sale</strong> — a modest cut, or a price this product hits in most big sales.
    These are still real discounts; they are just not special.</li>
  </ul>
  <p>Where a source gives a price history — a previous price, or a lowest-ever claim — the
  deal page shows it under &ldquo;Price history&rdquo;, so you can see why the verdict was given.
  14 deals carry a short price-history note and 9 carry a price-history chart.</p>
  <p>Where a &ldquo;was&rdquo; price is a list price the store rarely charged, the deal says so
  instead of letting the percentage flatter it. A deal with no solid evidence behind its
  price was left out.</p>
  <h2>What we cannot promise</h2>
  <ul>
    <li>Prices change and stock runs out. A price read in the evening may not be there later —
    check the price at the store before you buy.</li>
    <li>Most prices were read in deals roundups that name the store, not on the store page
    itself, because store pages block automated reads: Amazon refused the read, Walmart
    asked for a captcha, and Best Buy's search page loaded without showing prices. One
    price — the Cuisinart air fryer toaster oven at Target — was read on the store's own
    page. A YouTube video in which the creator checked prices live on the stores' own
    pages on 27 November backs 11 of the deals; the roundup or video is named on each deal.</li>
    <li>Links go to the store&rsquo;s own search for the product, so you land on the matching
    product even if the store rearranges its pages.</li>
    <li>Sale prices are in US dollars, as the stores showed them.</li>
  </ul>
  <h2>Sources used for this board</h2>
  <p class="source-list">CNN Underscored (headphones, laptops, Dyson, beauty, mattresses) &middot; ProductBible
  &middot; TechSpot &middot; 9to5Mac &middot; 9to5Google &middot; Business Insider &middot; SVR Deals
  &middot; Interfiction &middot; Gearbrain &middot; Mom.travel &middot; annakatherinepage (Dyson.com
  prices) &middot; PCMag &middot; PhoneArena &middot; Macworld &middot; Slickdeals &middot; 2ndShift
  &middot; GamesRadar &middot; hitechreports &middot; Popular Science &middot; AislePrompt
  &middot; koupon.ai &middot; Home Automation Weekly &middot; The Black Friday &middot; Stylingod
  &middot; SEAM &middot; PhillyVoice &middot; Bob Vila &middot; SportsUnc &middot; DC Rainmaker
  &middot; Six Minute Mile &middot; Tom's Guide &middot; RepReturn &middot; Pro Tool Reviews
  &middot; SuperOffers &middot; Digital Trends &middot; 4me.news &middot; The Gadgeteer
  &middot; gagadget &middot; BeastCompare &middot; Analytics Insight &middot; 9to5Toys (main event
  and day 6) &middot; MacRumors &middot; The Shortcut &middot; TradingView (Benzinga) &middot; iClarified
  &middot; The FINANCIAL &middot; YouTube, &ldquo;23 Black Friday Deals Checked LIVE&rdquo; (prices checked
  live on store pages, 27 Nov 2026). All prices read ${escape(CHECKED_LABEL)}.</p>
</article>`;
}

export function missingPage() {
  return `<article class="about">
  <h1>Not found</h1>
  <p>There is no deal at this address. <a href="#/">See all deals</a>.</p>
</article>`;
}
