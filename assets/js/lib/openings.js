// Which branches a company's drive was open to, role by role.
//
// The live season reads the drive list saved at deploy time
// (data/2027-branches.json); the archive reads each posting's own
// "Eligible: ..." note.

import { parseEligibility } from './eligibility.js';
import { sameCompanyStrict } from './match.js';

// [{ role, all, branches: [codes], other }] for one company; [] when unknown.
export function openingsFor(model, company) {
  if (model.openings) {
    const names = new Set([company.name, ...company.roles.map((r) => r.drive || r.company), ...company.offers.map((o) => o.company)].filter(Boolean));
    const drives = model.openings.filter((d) => [...names].some((n) => sameCompanyStrict(n, d.company)));
    // A hand-recorded list replaces the tracker's for that company.
    const manual = drives.filter((d) => d.manual);
    return dedupe((manual.length ? manual : drives).flatMap((d) => d.roles.filter((r) => r.all || r.branches.length)));
  }
  return dedupe(
    company.roles
      .map((r) => {
        const e = parseEligibility(r.comments, r.role);
        if (e.kind === 'all') return { role: r.role, all: true, branches: [], other: false };
        if (e.kind === 'list' && e.branches.length) return { role: r.role, all: false, branches: e.branches, other: false };
        return null;
      })
      .filter(Boolean),
  );
}

function dedupe(list) {
  const seen = new Set();
  return list.filter((r) => {
    const k = `${r.role}|${r.all}|${[...r.branches].sort().join(',')}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
