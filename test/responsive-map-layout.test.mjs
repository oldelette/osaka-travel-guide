import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import postcss from 'postcss';

const css = postcss.parse(readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8'));
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const dailyMap = readFileSync(new URL('../src/sections/DailyMap.tsx', import.meta.url), 'utf8');
const dailyItinerary = readFileSync(new URL('../src/sections/DailyItinerary.tsx', import.meta.url), 'utf8');
const transportDetails = readFileSync(new URL('../src/components/TransportDetails.tsx', import.meta.url), 'utf8');

function mediaApplies(params, width) {
  const max = params.match(/max-width\s*:\s*(\d+)px/);
  const min = params.match(/min-width\s*:\s*(\d+)px/);
  return (!max || width <= Number(max[1])) && (!min || width >= Number(min[1]));
}

function declarations(selector, width) {
  const result = new Map();
  css.walkRules((rule) => {
    if (!rule.selectors?.includes(selector)) return;
    let parent = rule.parent;
    while (parent && parent.type !== 'root') {
      if (parent.type === 'atrule' && parent.name === 'media' && !mediaApplies(parent.params, width)) return;
      parent = parent.parent;
    }
    rule.walkDecls((decl) => result.set(decl.prop, decl.value));
  });
  return result;
}

test('desktop keeps the itinerary and map in separate, non-overlapping columns', () => {
  const layout = declarations('.daily-map-experience', 1440);
  const panel = declarations('.daily-map-experience>.daily-map-section', 1440);
  const frame = declarations('.daily-map-experience .daily-map-frame', 1440);
  const map = declarations('.daily-map-experience .daily-map-canvas', 1440);

  assert.equal(layout.get('display'), 'grid');
  assert.match(layout.get('grid-template-columns'), /minmax/);
  assert.equal(panel.get('position'), 'sticky');
  assert.equal(frame.get('overflow'), 'hidden');
  assert.match(map.get('height'), /clamp\(/);
});

test('mobile places the map above the itinerary and removes sticky positioning', () => {
  const layout = declarations('.daily-map-experience', 390);
  const panel = declarations('.daily-map-experience>.daily-map-section', 390);
  const map = declarations('.daily-map-experience .daily-map-canvas', 390);

  assert.equal(layout.get('display'), 'flex');
  assert.equal(layout.get('flex-direction'), 'column');
  assert.equal(panel.get('order'), '-1');
  assert.equal(panel.get('position'), 'static');
  assert.match(map.get('height'), /36vh/);
  assert.equal(declarations('.daily-map-canvas', 390).get('position'), 'relative');
});

test('tablet retains side-by-side layout without using the desktop map height', () => {
  const layout = declarations('.daily-map-experience', 1024);
  const map = declarations('.daily-map-experience .daily-map-canvas', 1024);

  assert.equal(layout.get('display'), 'grid');
  assert.match(layout.get('grid-template-columns'), /310px/);
  assert.equal(map.get('height'), '280px');
});

test('map controls and markers keep usable touch targets at both breakpoints', () => {
  const zoomDesktop = declarations('.map-zoom-controls button', 1440);
  const zoomMobile = declarations('.map-zoom-controls button', 390);
  const markerDesktop = declarations('.itinerary-marker', 1440);
  const markerMobile = declarations('.itinerary-marker', 390);

  assert.equal(zoomDesktop.get('min-height'), '40px');
  assert.equal(zoomMobile.get('min-height'), '44px');
  assert.equal(markerDesktop.get('min-height'), '36px');
  assert.equal(markerMobile.get('min-height'), '44px');
});

test('search input avoids iOS focus zoom on mobile and keeps desktop sizing', () => {
  assert.equal(declarations('.inline-search input', 390).get('font-size'), '16px');
  assert.equal(declarations('.inline-search input', 1440).get('font'), "12px 'Noto Sans TC',sans-serif");
  assert.equal(declarations('.inline-search>button', 390).get('min-height'), '44px');
  assert.equal(declarations('.inline-search>button', 390).get('width'), '44px');
  assert.equal(declarations('.inline-search>button', 1440).get('width'), '34px');
  assert.equal(declarations('.topbar .print-button', 390).get('width'), '44px');
  assert.equal(declarations('.topbar .print-button', 390).get('font-size'), '0');
});

test('top bar with search stays visible while scrolling on desktop and mobile', () => {
  assert.equal(declarations('.topbar', 1440).get('position'), 'sticky');
  assert.equal(declarations('.topbar', 1440).get('top'), '0');
  assert.equal(declarations('.topbar', 390).get('position'), 'sticky');
  assert.equal(declarations('html', 1440).get('scroll-padding-top'), '88px');
  assert.equal(declarations('html', 390).get('scroll-padding-top'), '72px');
});

test('search submits the query to Google in a new tab instead of filtering guide content', () => {
  assert.match(app, /action="https:\/\/www\.google\.com\/search"/);
  assert.match(app, /method="get" target="_blank"/);
  assert.match(app, /type="search" name="q"/);
  assert.match(app, /type="submit" aria-label="送出搜尋"/);
  assert.doesNotMatch(app, /Google 搜尋/);
  assert.match(app, /className="print-button"/);
  assert.match(app, /aria-label="下載 PDF／列印"/);
  assert.doesNotMatch(app, /searchItems|searchResults/);
});

test('route alternatives and transport tables keep a single-column mobile layout', () => {
  assert.match(declarations('.day-route-links', 1440).get('grid-template-columns'), /auto-fit/);
  assert.equal(declarations('.day-route-links', 390).get('grid-template-columns'), '1fr');
  assert.equal(declarations('.transport-detail-row', 390).get('display'), 'grid');
  assert.match(declarations('.transport-detail-row', 390).get('grid-template-columns'), /82px/);
  assert.match(dailyMap, /stop\.optional \? 'optional'/);
  assert.match(dailyMap, /不會自動加入主線/);
});

test('transport detail tables and alternate route maps stay collapsed until requested', () => {
  assert.match(transportDetails, /<details className="transport-details">/);
  assert.match(transportDetails, /walkOnly/);
  assert.match(dailyMap, /<TransportDetails compact/);
  assert.match(dailyItinerary, /其他路線（/);
  assert.match(dailyItinerary, /查看各段地圖（/);
  assert.match(declarations('.day-route-alternatives>summary', 390).get('min-height'), /38px/);
});

test('daily heading and route summaries shrink without overlapping on desktop or mobile', () => {
  assert.equal(declarations('.day-heading>div:first-child', 1440).get('min-width'), '0');
  assert.equal(declarations('.day-heading>.big-day', 1024).get('flex'), 'none');
  assert.match(declarations('.day-quick-facts', 1024).get('grid-template-columns'), /minmax\(0,1fr\)/);
  assert.equal(declarations('.day-quick-facts>.day-route-links', 1024).get('grid-column'), '1/-1');
  assert.match(declarations('.day-quick-facts', 390).get('grid-template-columns'), /minmax\(0,1fr\)/);
  assert.equal(declarations('.day-route-links', 390).get('grid-template-columns'), '1fr');
});

test('mobile itinerary and map supporting text stays readable and wraps inside the viewport', () => {
  assert.equal(declarations('.main-content .stop-title h3', 390).get('font-size'), '18px');
  assert.match(declarations('.main-content :is(.day-heading p,.day-note p,.stop-content>p,.map-place-detail>p,.map-transport-note,.day-teaser small,.day-route-option>b,.day-route-option>small,.route-legs>summary,.day-route-alternatives>summary,.transport-details>summary,.transport-details>summary>span,.transport-walk-summary,.transport-compact-summary,.stop-time,.map-place-copy small,.map-pending,.map-day-tabs button span,.map-day-tabs button small,.daily-map-theme span)', 390).get('font-size'), /14px/);
  assert.equal(declarations('.main-content :is(.day-heading h2,.day-heading p,.stop-content>p,.map-place-detail>p,.day-route-option>small)', 390).get('overflow-wrap'), 'anywhere');
});
