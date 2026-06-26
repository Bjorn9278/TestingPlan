export const orders = [
  { id: 'BL-2026-0148', customer: 'Arpadis Benelux', origin: 'NLRTM', destination: 'BEANR', product: 'Chemical additives', status: 'In progress', value: '€ 8,450' },
  { id: 'BL-2026-0149', customer: 'OQEMA', origin: 'DEHAM', destination: 'NLRTM', product: 'Packed goods', status: 'Awaiting docs', value: '€ 3,920' },
  { id: 'BL-2026-0150', customer: 'KH Chemicals', origin: 'BEANR', destination: 'FRLEH', product: 'ADR shipment', status: 'Planned', value: '€ 6,200' },
  { id: 'BL-2026-0151', customer: 'Count Energy', origin: 'NLAMS', destination: 'ESBCN', product: 'Bulk liquid', status: 'Invoiced', value: '€ 11,760' }
];

export const transports = [
  { reference: 'TR-90018', carrier: 'Bella Fleet', driver: 'M. Janssen', eta: 'Today 14:30', status: 'Loading', location: 'Antwerp' },
  { reference: 'TR-90019', carrier: 'External Carrier', driver: 'P. Verbeek', eta: 'Tomorrow 09:00', status: 'Assigned', location: 'Rotterdam' },
  { reference: 'TR-90020', carrier: 'Bella Fleet', driver: 'S. Peeters', eta: '26-06-2026 16:00', status: 'In transit', location: 'Moerdijk' }
];

export const employees = [
  { name: 'Operations User', role: 'Operations', email: 'operations@bellalogistics.com', location: 'Antwerp', status: 'Active' },
  { name: 'Planning User', role: 'Planning', email: 'planning@bellalogistics.com', location: 'Rotterdam', status: 'Active' },
  { name: 'Finance User', role: 'Finance', email: 'finance@bellalogistics.com', location: 'Antwerp', status: 'Active' },
  { name: 'Management User', role: 'Management', email: 'management@bellalogistics.com', location: 'HQ', status: 'Active' }
];

export const documents = [
  { name: 'CMR BL-2026-0148.pdf', type: 'CMR', order: 'BL-2026-0148', uploadedBy: 'Operations User', date: '26-06-2026' },
  { name: 'SDS Chemical Additives.pdf', type: 'SDS', order: 'BL-2026-0148', uploadedBy: 'Planning User', date: '25-06-2026' },
  { name: 'Commercial Invoice.pdf', type: 'Invoice', order: 'BL-2026-0151', uploadedBy: 'Finance User', date: '24-06-2026' }
];
