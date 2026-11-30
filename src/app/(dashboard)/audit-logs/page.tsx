'use client'

import PageHeader from '../../components/PageHeader'
import DataTable from '../../components/DataTable'

const rows = [
  { time: '2026-11-30 09:12:04', user: 'Kapil Sharma', action: 'Login', target: 'Admin Console', ip: '103.21.44.10', result: 'Success' },
  { time: '2026-11-30 09:05:41', user: 'Rina Das', action: 'Created invoice', target: 'INV-2046', ip: '103.21.44.58', result: 'Success' },
  { time: '2026-11-30 08:48:19', user: 'Tom Hardy', action: 'Updated ticket', target: 'TKT-504', ip: '81.2.69.142', result: 'Success' },
  { time: '2026-11-29 18:22:07', user: 'Unknown', action: 'Login attempt', target: 'Admin Console', ip: '45.13.9.201', result: 'Failed' },
  { time: '2026-11-29 16:10:55', user: 'Kapil Sharma', action: 'Suspended organization', target: 'Greenfield Co', ip: '103.21.44.10', result: 'Success' },
  { time: '2026-11-29 14:33:30', user: 'Rina Das', action: 'Changed plan', target: 'Nova Retail', ip: '103.21.44.58', result: 'Success' },
  { time: '2026-11-29 11:02:12', user: 'Mark Lee', action: 'Exported audit logs', target: 'Audit Logs', ip: '103.21.44.77', result: 'Success' },
  { time: '2026-11-28 17:45:00', user: 'Kapil Sharma', action: 'Updated security policy', target: 'IP allow-list', ip: '103.21.44.10', result: 'Success' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Audit Logs" subtitle="Record of all administrative actions" />
      <DataTable
        columns={[
          { key: 'time', label: 'Time' },
          { key: 'user', label: 'User' },
          { key: 'action', label: 'Action' },
          { key: 'target', label: 'Target' },
          { key: 'ip', label: 'IP Address' },
          { key: 'result', label: 'Result', status: true },
        ]}
        rows={rows}
      />
    </>
  )
}
