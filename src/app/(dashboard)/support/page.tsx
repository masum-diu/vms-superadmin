'use client'

import PageHeader from '../../components/PageHeader'
import StatCard, { StatGrid } from '../../components/StatCard'
import DataTable from '../../components/DataTable'

const rows = [
  { id: 'TKT-501', subject: 'Cannot upload vendor documents', org: 'Acme Logistics', priority: 'High', assignee: 'Tom Hardy', status: 'Open' },
  { id: 'TKT-502', subject: 'Invoice shows wrong amount', org: 'BlueWave Foods', priority: 'Medium', assignee: 'Rina Das', status: 'In Progress' },
  { id: 'TKT-503', subject: 'Request to increase user limit', org: 'Nova Retail', priority: 'Low', assignee: 'Ayesha Khan', status: 'Open' },
  { id: 'TKT-504', subject: 'SSO login failing', org: 'Orbit Supplies', priority: 'Critical', assignee: 'Tom Hardy', status: 'In Progress' },
  { id: 'TKT-505', subject: 'Export report timeout', org: 'Pioneer Metals', priority: 'Medium', assignee: 'Ayesha Khan', status: 'Resolved' },
  { id: 'TKT-506', subject: 'Add custom domain', org: 'Harbor Freight Ltd', priority: 'Low', assignee: 'Rina Das', status: 'Resolved' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Support & Requests" subtitle="Customer tickets and feature requests" action="New Ticket" />
      <StatGrid>
        <StatCard label="Open Tickets" value="14" hint="+3 today" positive={false} />
        <StatCard label="In Progress" value="6" />
        <StatCard label="Resolved (7d)" value="38" hint="+12%" />
        <StatCard label="Avg Resolution" value="4.2 h" hint="-0.6 h" />
      </StatGrid>
      <DataTable
        columns={[
          { key: 'id', label: 'Ticket' },
          { key: 'subject', label: 'Subject' },
          { key: 'org', label: 'Organization' },
          { key: 'priority', label: 'Priority', status: true },
          { key: 'assignee', label: 'Assignee' },
          { key: 'status', label: 'Status', status: true },
        ]}
        rows={rows}
      />
    </>
  )
}
