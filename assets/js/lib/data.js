// Loads a season: the archive JSON for finished seasons; for the live season
// the Google Sheet itself, with the deployed snapshot as a fallback.

import { CONFIG } from '../config.js';
import { fetchSheetTab } from './gviz.js';
import { buildModel, slugify } from './stats.js';
import { mergeExtra } from './match.js';
import { addReported, applyOverrides, archiveCompanyRows, companyKey, companyRowsFromRows, finalizeOffer, offersFromRows } from './normalize.js';

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Could not load ${url} (HTTP ${res.status})`);
  return res.json();
}

// Cheap fingerprint so an unchanged sheet does not trigger a re-render.
function fingerprint(obj) {
  const s = JSON.stringify(obj);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return `${s.length}:${h >>> 0}`;
}

export async function loadArchive(id) {
  const season = CONFIG.seasons[id];
  const json = await fetchJson(season.data);
  const s = { ...season, branchStrength: json.branchStrength, cgpaBands: json.cgpaBands, branchCgpa: json.branchCgpa };
  return buildModel(s, applyOverrides(json.offers.map(finalizeOffer), season.overrides), archiveCompanyRows(json.companies), {
    source: 'archive',
    updated: json.updated,
    note: json.source,
  });
}

// Selections from the second source (refreshed on every deploy); [] if missing.
async function loadExtra(season) {
  if (!season.extra) return [];
  try {
    return (await fetchJson(season.extra)).offers || [];
  } catch {
    return [];
  }
}

// Eligible branches per drive, saved at deploy time; null if missing.
async function loadOpenings(season) {
  if (!season.openings) return null;
  try {
    return (await fetchJson(season.openings)).drives || null;
  } catch {
    return null;
  }
}

function modelFromTabs(season, tabs, meta, extra = [], openings = null) {
  const students = tabs[season.tabs.students] || [];
  const companies = tabs[season.tabs.companies] || [];
  const companyNames = companyRowsFromRows(companies).map((r) => r.company);
  const sheet = offersFromRows(students);
  const withReported = addReported(sheet, season.reported);
  const fromTracker = mergeExtra(withReported, extra, companyNames).slice(withReported.length);
  // Selections reported here are the newest news, so they go last: the
  // "Recently placed" list reads from the end.
  const offers = applyOverrides([...sheet, ...fromTracker, ...withReported.slice(sheet.length)], season.overrides);
  // Drives reported finished with no selections, while the sheet still has them blank.
  const closed = new Set((season.closedNoSelection || []).map(companyKey));
  const rows = companyRowsFromRows(companies).map((r) => (r.count === null && closed.has(r.companyKey) ? { ...r, count: 0 } : r));
  const model = buildModel(season, offers, rows, {
    ...meta,
    fingerprint: fingerprint([students, companies, extra.length, openings?.length]),
  });
  // Branch lists recorded by hand (config.js) come first and win.
  const manual = season.openingsManual || [];
  model.openings = (openings || manual.length) ? [...manual, ...(openings || [])] : null;
  return model;
}

export async function loadSnapshot(id) {
  const season = CONFIG.seasons[id];
  const [snap, extra, openings] = await Promise.all([fetchJson(season.snapshot), loadExtra(season), loadOpenings(season)]);
  return modelFromTabs(season, snap.tabs, { source: 'snapshot', fetchedAt: new Date(snap.fetchedAt) }, extra, openings);
}

export async function loadLive(id) {
  const season = CONFIG.seasons[id];
  const [students, companies, extra, openings] = await Promise.all([
    fetchSheetTab(season.sheetId, season.tabs.students),
    fetchSheetTab(season.sheetId, season.tabs.companies).catch(() => []),
    loadExtra(season),
    loadOpenings(season),
  ]);
  if (!students.length) throw new Error('No data came back');
  return modelFromTabs(
    season,
    { [season.tabs.students]: students, [season.tabs.companies]: companies },
    { source: 'live', fetchedAt: new Date() },
    extra,
    openings,
  );
}

// An internship season: selections per company, without student names.
export async function loadInternships(id) {
  const season = CONFIG.seasons[id];
  const json = await fetchJson(season.data);
  const companies = json.companies
    .map((c) => ({ ...c, name: c.company, key: companyKey(c.company), slug: slugify(c.company), domain: '' }))
    .sort((a, b) => b.count - a.count || (b.stipend || 0) - (a.stipend || 0) || a.name.localeCompare(b.name));
  const branches = {};
  for (const c of companies) for (const [b, n] of Object.entries(c.branches)) branches[b] = (branches[b] || 0) + n;
  const total = companies.reduce((a, c) => a + c.count, 0);
  const paid = companies.filter((c) => c.stipend !== null);
  const paidCount = paid.reduce((a, c) => a + c.count, 0);
  return {
    season,
    meta: { source: 'internships', updated: json.updated, fetchedAt: new Date(json.updated) },
    companies,
    totals: {
      selections: total,
      companies: companies.length,
      // Weighted by selections: the stipend an average intern gets.
      avgStipend: paidCount ? paid.reduce((a, c) => a + c.stipend * c.count, 0) / paidCount : null,
      maxStipend: paid.length ? Math.max(...paid.map((c) => c.stipend)) : null,
      withPpo: companies.filter((c) => c.ppo).reduce((a, c) => a + c.count, 0),
      branches: Object.fromEntries(Object.entries(branches).sort((a, b) => b[1] - a[1])),
    },
  };
}
