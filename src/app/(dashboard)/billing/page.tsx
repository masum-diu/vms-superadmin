'use client'

import PageHeader from '../../components/PageHeader'
import StatCard, { StatGrid } from '../../components/StatCard'
import DataTable from '../../components/DataTable'

const rows = [
  { invoice: 'INV-2041', org: 'Acme Logistics', amount: '$2,990', issued: '2026-11-01', due: '2026-11-15', status: 'Paid' },
  { invoice: 'INV-2042', org: 'BlueWave Foods', amount: '$99', issued: '2026-11-05', due: '2026-11-20', status: 'Paid' },
  { invoice: 'INV-2043', org: 'Zenith Traders', amount: '$99', issued: '2026-11-10', due: '2026-11-25', status: 'Overdue' },
  { invoice: 'INV-2044', org: 'Nova Retail', amount: '$29', issued: '2026-11-19', due: '2026-12-04', status: 'Due' },
  { invoice: 'INV-2045', org: 'Orbit Supplies', amount: '$2,990', issued: '2026-11-12', due: '2026-11-27', status: 'Paid' },
  { invoice: 'INV-2046', org: 'Greenfield Co', amount: '$29', issued: '2026-11-03', due: '2026-11-18', status: 'Failed' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Billing & Invoices" subtitle="Payments and invoice history" action="Create Invoice" />
      <StatGrid>
        <StatCard label="Revenue (Nov)" value="$48,200" hint="+8.2%" />
        <StatCard label="Paid Invoices" value="96" hint="+5" />
        <StatCard label="Outstanding" value="$3,420" hint="12 invoices" positive={false} />
        <StatCard label="Failed Payments" value="3" hint="+1" positive={false} />
      </StatGrid>
      <DataTable
        columns={[
          { key: 'invoice', label: 'Invoice' },
          { key: 'org', label: 'Organization' },
          { key: 'amount', label: 'Amount' },
          { key: 'issued', label: 'Issued' },
          { key: 'due', label: 'Due' },
          { key: 'status', label: 'Status', status: true },
        ]}
        rows={rows}
      />
    </>
  )
}
