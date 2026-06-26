import AppShell from '@/components/AppShell';
import StatusBadge from '@/components/StatusBadge';
import { orders, transports } from '@/data/mock';

export default function DashboardPage() {
  return (
    <AppShell>
      <h1>Order dashboard</h1>
      <p className="subtitle">Real-time overview of orders, transport and documents.</p>
      <div className="grid">
        <div className="card kpi">Open Orders<strong>24</strong></div>
        <div className="card kpi">In Progress<strong>8</strong></div>
        <div className="card kpi">Awaiting Documents<strong>5</strong></div>
        <div className="card kpi">Monthly Revenue<strong>€ 184k</strong></div>
      </div>
      <div style={{ height: 18 }} />
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card">
          <h2>Recent orders</h2>
          <table className="table">
            <thead><tr><th>Order</th><th>Customer</th><th>Route</th><th>Status</th><th>Value</th></tr></thead>
            <tbody>{orders.map(o => <tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.origin} → {o.destination}</td><td><StatusBadge status={o.status} /></td><td>{o.value}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="card">
          <h2>Live transport</h2>
          {transports.map(t => <p key={t.reference}><strong>{t.reference}</strong><br />{t.location} · {t.eta}<br /><StatusBadge status={t.status} /></p>)}
        </div>
      </div>
    </AppShell>
  );
}
