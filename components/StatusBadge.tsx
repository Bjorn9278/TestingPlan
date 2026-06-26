export default function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  const cls = s.includes('invoice') || s.includes('active') || s.includes('delivered') ? 'green' : s.includes('await') || s.includes('loading') ? 'yellow' : s.includes('cancel') ? 'red' : '';
  return <span className={`badge ${cls}`}>{status}</span>;
}
