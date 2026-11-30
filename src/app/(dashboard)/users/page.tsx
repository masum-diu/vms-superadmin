'use client'

import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import PageHeader from '../../components/PageHeader'
import Section from '../../components/Section'
import DataTable from '../../components/DataTable'

const roles = [
  { name: 'Super Admin', desc: 'Full platform access', count: 2 },
  { name: 'Billing Manager', desc: 'Plans, invoices and payments', count: 3 },
  { name: 'Support Agent', desc: 'Tickets and organization lookup', count: 8 },
  { name: 'Auditor', desc: 'Read-only access to logs and reports', count: 2 },
]

const rows = [
  { name: 'Kapil Sharma', email: 'kapil@oxivms.com', role: 'Super Admin', last: '2026-11-30 09:12', status: 'Active' },
  { name: 'Rina Das', email: 'rina@oxivms.com', role: 'Billing Manager', last: '2026-11-29 17:40', status: 'Active' },
  { name: 'Tom Hardy', email: 'tom@oxivms.com', role: 'Support Agent', last: '2026-11-30 08:05', status: 'Active' },
  { name: 'Ayesha Khan', email: 'ayesha@oxivms.com', role: 'Support Agent', last: '2026-11-27 11:22', status: 'Active' },
  { name: 'Mark Lee', email: 'mark@oxivms.com', role: 'Auditor', last: '2026-11-20 14:30', status: 'Disabled' },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Platform Users & Roles" subtitle="Staff accounts and permissions" action="Invite User" />
      <Section title="Roles">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
          {roles.map((r) => (
            <Box key={r.name} sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography fontWeight={600}>{r.name}</Typography>
                <Chip size="small" label={r.count} />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {r.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Section>
      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role' },
          { key: 'last', label: 'Last Login' },
          { key: 'status', label: 'Status', status: true },
        ]}
        rows={rows}
      />
    </>
  )
}
