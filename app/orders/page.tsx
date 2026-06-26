import AppShell from '@/components/AppShell';
import StatusBadge from '@/components/StatusBadge';
import { orders } from '@/data/mock';

export default function OrdersPage() {
  return (
    <AppShell>
      <h1>Orders</h1>
      <p className="subtitle">General information, order lines, additional charges, transport and invoicing.</p>
      <div className="actions"><button className="button">Create order</button><button className="button secondary">Export</button></div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Order No.</th><th>Customer</th><th>Product</th><th>Origin</th><th>Destination</th><th>Status</th><th>Value</th></tr></thead>
          <tbody>{orders.map(o => <tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.product}</td><td>{o.origin}</td><td>{o.destination}</td><td><StatusBadge status={o.status} /></td><td>{o.value}</td></tr>)}</tbody>
        </table>
      </div>
      <div style={{ height: 18 }} />
      <div className="card">
        <h2>New order example</h2>
        <div className="form">
          <div className="two"><label>Customer<input className="input" placeholder="Select customer" /></label><label>Order status<input className="input" value="Draft" readOnly /></label></div>
          <div className="two"><label>Origin UN/LOCODE<input className="input" placeholder="NLRTM" /></label><label>Destination UN/LOCODE<input className="input" placeholder="BEANR" /></label></div>
          <h3>Order lines</h3>
          <table className="table"><thead><tr><th>Product</th><th>UN No.</th><th>ADR</th><th>Qty</th><th>Unit</th></tr></thead><tbody><tr><td><input className="input" placeholder="Product" /></td><td><input className="input" placeholder="Auto" /></td><td><input className="input" placeholder="Auto" /></td><td><input className="input" placeholder="0" /></td><td><input className="input" placeholder="MT" /></td></tr></tbody></table>
          <button className="button secondary">Add line</button>
        </div>
      </div>
    </AppShell>
  );
}
