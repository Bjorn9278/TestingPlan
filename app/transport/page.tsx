import AppShell from '@/components/AppShell';
import StatusBadge from '@/components/StatusBadge';
import { transports } from '@/data/mock';

export default function TransportPage() {
  return (
    <AppShell>
      <h1>Transport orders</h1>
      <p className="subtitle">Carrier, driver, ETA/ETD, status and POD follow-up.</p>
      <div className="actions"><button className="button">Create transport order</button><button className="button secondary">Planning view</button></div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Reference</th><th>Carrier</th><th>Driver</th><th>ETA</th><th>Location</th><th>Status</th></tr></thead>
          <tbody>{transports.map(t => <tr key={t.reference}><td>{t.reference}</td><td>{t.carrier}</td><td>{t.driver}</td><td>{t.eta}</td><td>{t.location}</td><td><StatusBadge status={t.status} /></td></tr>)}</tbody>
        </table>
      </div>
    </AppShell>
  );
}
