import AppShell from '@/components/AppShell';
import StatusBadge from '@/components/StatusBadge';
import { employees } from '@/data/mock';

export default function EmployeesPage() {
  return (
    <AppShell>
      <h1>Employees & roles</h1>
      <p className="subtitle">Employee login accounts, departments, roles and permissions.</p>
      <div className="actions"><button className="button">Add employee</button><button className="button secondary">Manage roles</button></div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Location</th><th>Status</th></tr></thead>
          <tbody>{employees.map(e => <tr key={e.email}><td>{e.name}</td><td>{e.role}</td><td>{e.email}</td><td>{e.location}</td><td><StatusBadge status={e.status} /></td></tr>)}</tbody>
        </table>
      </div>
      <div style={{ height: 18 }} />
      <div className="card">
        <h2>Role permissions</h2>
        <table className="table"><thead><tr><th>Role</th><th>Orders</th><th>Transport</th><th>Invoices</th><th>Users</th></tr></thead><tbody><tr><td>Administrator</td><td>View/Edit/Delete</td><td>View/Edit/Delete</td><td>Approve</td><td>Manage</td></tr><tr><td>Operations</td><td>View/Edit</td><td>View/Edit</td><td>View</td><td>-</td></tr><tr><td>Finance</td><td>View</td><td>View</td><td>View/Edit/Approve</td><td>-</td></tr></tbody></table>
      </div>
    </AppShell>
  );
}
