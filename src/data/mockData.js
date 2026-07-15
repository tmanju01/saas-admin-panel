// Realistic MarinaPy SaaS mock data for dashboard and registry

export const plans = {
  Free: { name: 'Free', price: 0, color: 'text-slate-500 bg-slate-100 dark:bg-slate-900/60 dark:text-slate-400' },
  Starter: { name: 'Starter', price: 49, color: 'text-sky-500 bg-sky-100 dark:bg-sky-950/40 dark:text-sky-400' },
  Growth: { name: 'Growth', price: 189, color: 'text-indigo-500 bg-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-400' },
  Enterprise: { name: 'Enterprise', price: 1299, color: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400' },
};

export const statuses = {
  Active: { label: 'Active', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  Trialing: { label: 'Trialing', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' },
  Overdue: { label: 'Overdue', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  Suspended: { label: 'Suspended', color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' }
};

const names = [
  'Maya Carter', 'Noah Vasquez', 'Ava Ramirez', 'Leo Brooks', 'Isla Morrison',
  'Miles Chen', 'Nora Patel', 'Ethan Reynolds', 'Zoe Brooks', 'Finn Morales',
  'Luna Vega', 'Oliver Hayes', 'Mila Tanner', 'Lucas Harper', 'Ari Turner',
  'Hazel Price', 'Owen Grant', 'Chloe Rivera', 'Eli Wallace', 'Ruby Douglas',
  'Caleb Ross', 'Ivy Parker', 'Nolan Price', 'Sienna Woods', 'Jonah Bell',
  'Eliana Shaw', 'Theo Hughes', 'Maya Fox', 'Caleb Bishop', 'Leah Brooks',
  'Owen Reed', 'Nina Cole', 'Luca Kim', 'Sophie Lane', 'Mason Hart',
  'Ella Knight', 'Riley Fox', 'Mila West', 'Jayden Cruz', 'Amelia Sloan',
  'Evan Shaw', 'Aria Flynn', 'Julian Boone', 'Layla Miles', 'Isaac Chen',
  'Sadie Tate', 'Asher Cole', 'Lucy Young', 'Evan Grant', 'Hazel Ross'
];

const companies = [
  'MarinaPy', 'HarborLogic', 'NauticFlow', 'TideWorks', 'PortAxis', 'WaveLine', 'AquaEdge', 'CurrentOps', 'OceanGrid', 'BeaconAI',
  'DriftStack', 'HarborBeam', 'SeaPulse', 'BlueDock', 'VesselCore', 'SailSync', 'AnchorWave', 'ShipSignal', 'Portchain', 'Lighthouse Labs'
];

const locations = [
  'San Francisco, US', 'Seattle, US', 'London, UK', 'Copenhagen, DK', 'Rotterdam, NL', 'Tokyo, JP', 'Sydney, AU', 'Singapore, SG', 'Vancouver, CA', 'Dubai, AE'
];

const systemOSs = ['Linux (Ubuntu 24.04)', 'Alpine Linux', 'Windows Server 2022', 'Debian 12', 'Red Hat Enterprise Linux 9'];

const generateMockCustomers = () => {
  const customers = [];
  const baseDate = new Date('2025-01-01');

  for (let i = 1; i <= 105; i++) {
    const name = names[i % names.length];
    const company = companies[i % companies.length];
    const email = `${name.toLowerCase().replace(/\s+/g, '.')}@${company.toLowerCase().replace(/[^a-z]/g, '')}.com`;
    const planKeys = Object.keys(plans);
    const plan = planKeys[i % planKeys.length];
    const statusKeys = Object.keys(statuses);
    const status = statusKeys[i % statusKeys.length];

    const basePrice = plans[plan].price;
    const mrr = basePrice === 0 ? 0 : basePrice + Math.floor(Math.random() * basePrice * 2.5);

    const createdAt = new Date(baseDate.getTime() + i * 2 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0];

    const cpuUsage = Math.floor(Math.random() * 55) + 20;
    const memoryUsage = Math.floor(Math.random() * 55) + 25;
    const apiCalls = Math.floor(Math.random() * 900000) + 30000;

    customers.push({
      id: `usr-${i.toString().padStart(4, '0')}`,
      name,
      email,
      company,
      plan,
      mrr,
      status,
      createdAt,
      usage: {
        cpu: cpuUsage,
        memory: memoryUsage,
        apiCalls
      },
      metadata: {
        location: locations[i % locations.length],
        ipAddress: `198.51.${Math.floor(i / 16)}.${Math.floor(Math.random() * 240) + 15}`,
        environment: i % 7 === 0 ? 'Staging' : 'Production',
        serverOS: systemOSs[i % systemOSs.length],
        supportTickets: Math.floor(Math.random() * 6),
        lastLogin: new Date(Date.now() - Math.random() * 4 * 24 * 60 * 60 * 1000).toISOString(),
        billingAddress: {
          street: `${300 + i} Lighthouse Way`,
          city: locations[i % locations.length].split(', ')[0],
          country: locations[i % locations.length].split(', ')[1]
        }
      }
    });
  }

  return customers;
};

export const mockCustomers = generateMockCustomers();

// Real-time server status analytics logs
export const mockActivityLogs = [
  { id: 1, type: 'info', message: 'API Gateway processed 45.2k requests/sec successfully.', time: 'Just now', code: 'API_OK' },
  { id: 2, type: 'warning', message: 'CPU spike detected on isolate-nyc-11 (88% utilization).', time: '2m ago', code: 'SYS_CPU' },
  { id: 3, type: 'success', message: 'Persistent storage snapshot completed for WaveLine.', time: '14m ago', code: 'DB_SYNC' },
  { id: 4, type: 'error', message: 'Billing webhook delivery failed for HarborLogic (retrying now).', time: '22m ago', code: 'WEBHOOK_ERR' },
  { id: 5, type: 'info', message: 'Growth plan renewal processed for PortAxis with 24/7 SLA.', time: '35m ago', code: 'BILL_UP' },
  { id: 6, type: 'success', message: 'Realtime event pipeline validated 1.3M records with zero drops.', time: '1h ago', code: 'PIPE_OK' },
  { id: 7, type: 'warning', message: 'Request rate approaching threshold for OceanGrid (92 req/s).', time: '2h ago', code: 'API_LIMIT' },
  { id: 8, type: 'error', message: 'SSL certificate renewal failed for staging gateway.', time: '3h ago', code: 'CERT_FAIL' }
];

// Telemetry datasets for visual rendering
export const telemetryData = {
  monthlyRevenue: [
    { month: 'Jan', revenue: 47200, users: 1380, load: 34 },
    { month: 'Feb', revenue: 52400, users: 1600, load: 42 },
    { month: 'Mar', revenue: 61800, users: 1880, load: 47 },
    { month: 'Apr', revenue: 71300, users: 2240, load: 53 },
    { month: 'May', revenue: 83500, users: 2860, load: 59 },
    { month: 'Jun', revenue: 93900, users: 3450, load: 65 },
    { month: 'Jul', revenue: 104500, users: 4120, load: 70 }
  ],
  categoryShare: [
    { name: 'Enterprise', value: 52, color: '#10b981' },
    { name: 'Growth', value: 28, color: '#6366f1' },
    { name: 'Starter', value: 15, color: '#0ea5e9' },
    { name: 'Free', value: 5, color: '#64748b' }
  ],
  systemLoadTimeline: [
    { time: '10:00', cpu: 44, ram: 54, network: 70 },
    { time: '11:00', cpu: 49, ram: 59, network: 67 },
    { time: '12:00', cpu: 62, ram: 66, network: 84 },
    { time: '13:00', cpu: 78, ram: 74, network: 91 },
    { time: '14:00', cpu: 59, ram: 70, network: 82 },
    { time: '15:00', cpu: 52, ram: 67, network: 79 },
    { time: '16:00', cpu: 43, ram: 63, network: 72 }
  ]
};
