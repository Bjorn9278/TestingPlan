import AppShell from '@/components/AppShell';
import { documents } from '@/data/mock';

export default function DocumentsPage() {
  return (
    <AppShell>
      <h1>Document center</h1>
      <p className="subtitle">Upload and manage CMR, B/L, invoices, packing lists, SDS and customs documents.</p>
      <div className="actions"><button className="button">Upload document</button><button className="button secondary">Scan OCR</button></div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Document</th><th>Type</th><th>Order</th><th>Uploaded by</th><th>Date</th></tr></thead>
          <tbody>{documents.map(d => <tr key={d.name}><td>{d.name}</td><td>{d.type}</td><td>{d.order}</td><td>{d.uploadedBy}</td><td>{d.date}</td></tr>)}</tbody>
        </table>
      </div>
    </AppShell>
  );
}
