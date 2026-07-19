/**
 * Dependency-free smoke test: checks the running site over HTTP.
 *
 *   BASE_URL=http://localhost:8080 node scripts/smoke.mjs
 *
 * Exits non-zero on the first failure. Meant for post-deploy checks and CI —
 * it does not replace browser verification of the admin (see docs/TESTING.md).
 */
const BASE = process.env.BASE_URL || "http://localhost:8080";

/** @type {{name:string, path:string, status:number, includes?:string, excludes?:string}[]} */
const checks = [
  { name: "home", path: "/", status: 200, includes: "yvnalvworks" },
  { name: "projects index", path: "/projects", status: 200, includes: "VialVision" },
  { name: "project detail", path: "/projects/prodigy", status: 200, includes: "Prodigy" },
  { name: "articles index", path: "/articles", status: 200 },
  { name: "published article", path: "/articles/inventory-forecasting", status: 200 },
  { name: "draft article is private", path: "/articles/used-car-price-prediction", status: 404 },
  { name: "services index", path: "/services", status: 200 },
  { name: "service detail", path: "/services/computer-vision", status: 200, includes: "Outcomes" },
  { name: "rescued orphan service", path: "/services/data-collection", status: 200 },
  { name: "contact", path: "/contact", status: 200, includes: "yvnalvworks@gmail.com" },
  { name: "admin", path: "/admin", status: 200 },
];

let failed = 0;

for (const c of checks) {
  try {
    const res = await fetch(BASE + c.path, { redirect: "follow" });
    const body = c.includes || c.excludes ? await res.text() : "";
    const problems = [];

    if (res.status !== c.status) problems.push(`status ${res.status} (want ${c.status})`);
    if (c.includes && !body.includes(c.includes)) problems.push(`missing "${c.includes}"`);
    if (c.excludes && body.includes(c.excludes)) problems.push(`unexpected "${c.excludes}"`);

    if (problems.length) {
      failed++;
      console.log(`FAIL  ${c.name.padEnd(26)} ${c.path} — ${problems.join(", ")}`);
    } else {
      console.log(`ok    ${c.name.padEnd(26)} ${c.path}`);
    }
  } catch (err) {
    failed++;
    console.log(`FAIL  ${c.name.padEnd(26)} ${c.path} — ${err.message}`);
  }
}

// One header check to confirm nginx security headers are in front.
try {
  const res = await fetch(BASE + "/");
  const h = res.headers.get("x-content-type-options");
  if (h === "nosniff") console.log(`ok    security headers          x-content-type-options: ${h}`);
  else { failed++; console.log(`FAIL  security headers          x-content-type-options: ${h}`); }
} catch (err) {
  failed++;
  console.log(`FAIL  security headers          ${err.message}`);
}

console.log(`\n${failed ? `${failed} check(s) failed` : "all checks passed"}`);
process.exit(failed ? 1 : 0);
