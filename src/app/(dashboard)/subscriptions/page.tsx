'use client'

import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'

const rows = [
  { id: 'SUB-1001', org: 'Acme Logistics', plan: 'Enterprise', cycle: 'Yearly', amount: '$2,990', renewal: '2027-03-01', status: 'Active' },
  { id: 'SUB-1002', org: 'BlueWave Foods', plan: 'Business', cycle: 'Monthly', amount: '$99', renewal: '2026-12-22', status: 'Trial' },
  { id: 'SUB-1003', org: 'Nova Retail', plan: 'Starter', cycle: 'Monthly', amount: '$29', renewal: '2026-12-19', status: 'Active' },
  { id: 'SUB-1004', org: 'Zenith Traders', plan: 'Business', cycle: 'Monthly', amount: '$99', renewal: '2026-12-17', status: 'Pending' },
  { id: 'SUB-1005', org: 'Orbit Supplies', plan: 'Enterprise', cycle: 'Yearly', amount: '$2,990', renewal: '2027-06-12', status: 'Active' },
  { id: 'SUB-1006', org: 'Greenfield Co', plan: 'Starter', cycle: 'Monthly', amount: '$29', renewal: '2026-12-05', status: 'Suspended' },
  { id: 'SUB-1007', org: 'Lotus Textiles', plan: 'Starter', cycle: 'Monthly', amount: '$29', renewal: '-', status: 'Cancelled' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Subscriptions" subtitle="Active and past organization subscriptions" />
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'org', label: 'Organization' },
          { key: 'plan', label: 'Plan' },
          { key: 'cycle', label: 'Billing Cycle' },
          { key: 'amount', label: 'Amount' },
          { key: 'renewal', label: 'Renewal' },
          { key: 'status', label: 'Status', status: true },
        ]}
        rows={rows}
      />
    </>
  )
}
