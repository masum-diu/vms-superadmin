'use client'

import PageHeader from '../../components/PageHeader'
import StatCard, { StatGrid } from '../../components/StatCard'
import DataTable from '../../components/DataTable'

const rows = [
  { service: 'API Gateway', status: 'Operational', uptime: '99.98%', latency: '112 ms', checked: '1 min ago' },
  { service: 'Authentication', status: 'Operational', uptime: '99.99%', latency: '86 ms', checked: '1 min ago' },
  { service: 'Database (Primary)', status: 'Operational', uptime: '99.95%', latency: '24 ms', checked: '1 min ago' },
  { service: 'File Storage', status: 'Degraded', uptime: '98.70%', latency: '420 ms', checked: '2 min ago' },
  { service: 'Email Service', status: 'Operational', uptime: '99.90%', latency: '230 ms', checked: '2 min ago' },
  { service: 'Background Workers', status: 'Operational', uptime: '99.80%', latency: '-', checked: '3 min ago' },
  { service: 'Payment Webhooks', status: 'Down', uptime: '97.20%', latency: '-', checked: '1 min ago' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="System Health" subtitle="Live status of platform services" />
      <StatGrid>
        <StatCard label="Overall Uptime" value="99.91%" hint="Last 30 days" />
        <StatCard label="Avg Response Time" value="138 ms" hint="-12 ms" />
        <StatCard label="Error Rate" value="0.24%" hint="+0.05%" positive={false} />
        <StatCard label="Active Incidents" value="2" hint="1 degraded, 1 down" positive={false} />
      </StatGrid>
      <DataTable
        searchable={false}
        columns={[
          { key: 'service', label: 'Service' },
          { key: 'status', label: 'Status', status: true },
          { key: 'uptime', label: 'Uptime (30d)' },
          { key: 'latency', label: 'Latency' },
          { key: 'checked', label: 'Last Checked' },
        ]}
        rows={rows}
      />
    </>
  )
}
