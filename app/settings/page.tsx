import AppShell from '@/components/AppShell';

export default function SettingsPage() {
  return (
    <AppShell>
      <h1>Settings</h1>
      <p className="subtitle">Bella-managed dropdowns, charge types, products, UN/LOCODES, customers and suppliers.</p>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card"><h2>Charge types</h2><table className="table"><thead><tr><th>Name</th><th>Default VAT</th><th>Active</th></tr></thead><tbody><tr><td>Freight</td><td>21%</td><td>Yes</td></tr><tr><td>Waiting time</td><td>21%</td><td>Yes</td></tr><tr><td>Documentation</td><td>21%</td><td>Yes</td></tr></tbody></table></div>
        <div className="card"><h2>Products</h2><table className="table"><thead><tr><th>Product</th><th>UN</th><th>ADR</th></tr></thead><tbody><tr><td>Chemical additive</td><td>UN1993</td><td>3</td></tr><tr><td>Packed goods</td><td>-</td><td>-</td></tr></tbody></table></div>
        <div className="card"><h2>UN/LOCODES</h2><table className="table"><thead><tr><th>Code</th><th>Location</th><th>Country</th></tr></thead><tbody><tr><td>NLRTM</td><td>Rotterdam</td><td>Netherlands</td></tr><tr><td>BEANR</td><td>Antwerp</td><td>Belgium</td></tr></tbody></table></div>
        <div className="card"><h2>Security</h2><p>2FA, password policy, session timeout and audit log will be connected in the next coding phase.</p></div>
      </div>
    </AppShell>
  );
}
