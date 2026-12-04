export type Level = 'Low' | 'Medium' | 'High' | 'Critical';
export const level = (s: number): Level => (s >= 80 ? 'Critical' : s >= 60 ? 'High' : s >= 40 ? 'Medium' : 'Low');

export type Node = { id: string; label: string; x: number; y: number; risk: number; rto: number; svc?: boolean; note: string };

// Fictional bank infrastructure (mock data). rto = target recovery time in minutes.
export const nodes: Node[] = [
  { id: 'mobile', label: 'Mobile Banking', x: 120, y: 50, risk: 48, rto: 60, svc: true, note: 'Customer mobile app backend' },
  { id: 'internet', label: 'Internet Banking', x: 330, y: 50, risk: 52, rto: 60, svc: true, note: 'Web banking portal' },
  { id: 'pay', label: 'Payment Gateway', x: 540, y: 50, risk: 66, rto: 45, svc: true, note: 'Cards and MFS settlement' },
  { id: 'atm', label: 'ATM Network', x: 750, y: 50, risk: 41, rto: 120, svc: true, note: 'Branch and standalone ATMs' },
  { id: 'api', label: 'API Gateway', x: 330, y: 160, risk: 74, rto: 30, note: 'Routes all channel traffic' },
  { id: 'auth', label: 'Authentication Server', x: 540, y: 160, risk: 69, rto: 30, note: 'Login, OTP and session tokens' },
  { id: 'core', label: 'Core Banking System', x: 435, y: 270, risk: 83, rto: 20, note: 'Accounts, ledger and posting' },
  { id: 'custdb', label: 'Customer Database', x: 270, y: 370, risk: 71, rto: 40, note: 'Synthetic customer records' },
  { id: 'txdb', label: 'Transaction Database', x: 600, y: 370, risk: 88, rto: 25, note: 'Transaction ledger store' },
  { id: 'backup', label: 'Backup Server', x: 435, y: 450, risk: 57, rto: 90, note: 'Immutable nightly snapshots' },
  { id: 'dc', label: 'Primary Data Center', x: 780, y: 450, risk: 45, rto: 180, note: 'Hosting, power and network' },
];

// [a, b] means "a depends on b".
export const edges: [string, string][] = [
  ['mobile', 'api'], ['internet', 'api'], ['pay', 'api'], ['atm', 'core'], ['api', 'auth'], ['api', 'core'],
  ['auth', 'core'], ['core', 'txdb'], ['core', 'custdb'], ['txdb', 'backup'], ['custdb', 'backup'],
  ['core', 'dc'], ['txdb', 'dc'], ['custdb', 'dc'], ['backup', 'dc'],
];

export const scenarios = [
  { id: 'ransomware', name: 'Ransomware', root: 'txdb', loss: 18, desc: 'Transaction Database becomes unavailable.' },
  { id: 'ddos', name: 'DDoS', root: 'api', loss: 9, desc: 'API Gateway availability drops sharply.' },
  { id: 'outage', name: 'Data Center Outage', root: 'dc', loss: 32, desc: 'Primary data center is unreachable.' },
  { id: 'api', name: 'API Compromise', root: 'auth', loss: 14, desc: 'Authentication component is compromised.' },
  { id: 'insider', name: 'Insider Threat', root: 'custdb', loss: 11, desc: 'Unauthorized changes in customer data.' },
];
export type Scenario = (typeof scenarios)[number];

export const byId = (id: string) => nodes.find((n) => n.id === id)!;

/** Everything that directly or indirectly depends on the failed root (mock dependency propagation). */
export function impact(root: string): Set<string> {
  const hit = new Set<string>([root]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [a, b] of edges) if (hit.has(b) && !hit.has(a)) { hit.add(a); changed = true; }
  }
  return hit;
}

export function recoveryPlan(rootId: string) {
  const r = byId(rootId).label;
  return [
    { title: 'Contain the incident', why: `Stop spread from ${r} to connected systems.`, min: 10 },
    { title: 'Isolate affected components', why: 'Cut network paths to every impacted dependency.', min: 15 },
    { title: 'Verify backup integrity', why: 'Confirm the last clean snapshot before any restore.', min: 25 },
    { title: `Recover ${r}`, why: 'Highest business criticality and lowest RTO.', min: 40 },
    { title: 'Restore Core Banking', why: 'Every customer service depends on it.', min: 30 },
    { title: 'Restore API and Auth layer', why: 'Reopens the path for all digital channels.', min: 20 },
    { title: 'Restore customer channels', why: 'Mobile, internet, payment and ATM services return.', min: 30 },
    { title: 'Verify service health', why: 'Run health checks and get human approval to go live.', min: 20 },
  ];
}
