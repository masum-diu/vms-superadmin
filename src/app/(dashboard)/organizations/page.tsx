'use client'

import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'

const rows = [
  { id: 'ORG-001', name: 'Acme Logistics', owner: 'John Carter', plan: 'Enterprise', users: 240, status: 'Active' },
  { id: 'ORG-002', name: 'BlueWave Foods', owner: 'Maria Lopez', plan: 'Business', users: 85, status: 'Trial' },
  { id: 'ORG-003', name: 'Nova Retail', owner: 'Aiden Smith', plan: 'Starter', users: 18, status: 'Active' },
  { id: 'ORG-004', name: 'Zenith Traders', owner: 'Priya Nair', plan: 'Business', users: 62, status: 'Pending' },
  { id: 'ORG-005', name: 'Orbit Supplies', owner: 'Liam Chen', plan: 'Enterprise', users: 310, status: 'Active' },
  { id: 'ORG-006', name: 'Greenfield Co', owner: 'Sara Khan', plan: 'Starter', users: 9, status: 'Suspended' },
  { id: 'ORG-007', name: 'Pioneer Metals', owner: 'David Brown', plan: 'Business', users: 120, status: 'Active' },
  { id: 'ORG-008', name: 'Skyline Packaging', owner: 'Emma Wilson', plan: 'Business', users: 74, status: 'Active' },
  { id: 'ORG-009', name: 'Harbor Freight Ltd', owner: 'Omar Ali', plan: 'Enterprise', users: 198, status: 'Active' },
  { id: 'ORG-010', name: 'Lotus Textiles', owner: 'Anita Rao', plan: 'Starter', users: 14, status: 'Cancelled' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Organizations" subtitle="Manage all tenant organizations" action="Add Organization" />
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'name', label: 'Organization' },
          { key: 'owner', label: 'Owner' },
          { key: 'plan', label: 'Plan' },
          { key: 'users', label: 'Users' },
          { key: 'status', label: 'Status', status: true },
        ]}
        rows={rows}
      />
    </>
  )
}
