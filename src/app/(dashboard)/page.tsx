'use client'

import { useMemo, useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Select from '@mui/material/Select'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ApartmentOutlined from '@mui/icons-material/ApartmentOutlined'
import CheckCircle from '@mui/icons-material/CheckCircle'
import AccessTime from '@mui/icons-material/AccessTime'
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined'
import LayersOutlined from '@mui/icons-material/LayersOutlined'
import BarChartOutlined from '@mui/icons-material/BarChartOutlined'
import MoreHoriz from '@mui/icons-material/MoreHoriz'
import FilterAltOutlined from '@mui/icons-material/FilterAltOutlined'
import ErrorOutline from '@mui/icons-material/ErrorOutline'
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined'
import EventNoteOutlined from '@mui/icons-material/EventNoteOutlined'
import HistoryOutlined from '@mui/icons-material/HistoryOutlined'
import RocketLaunchOutlined from '@mui/icons-material/RocketLaunchOutlined'
import ArrowForward from '@mui/icons-material/ArrowForward'
import Link from 'next/link'

/* ---------- data ---------- */

const stats = [
  { label: 'Total Tenants', value: '128', bg: '#eef5ff', color: '#1677ff', icon: ApartmentOutlined },
  { label: 'Active Tenants', value: '112', bg: '#e9f9ef', color: '#fff', solid: '#2db55d', icon: CheckCircle },
  { label: 'Trial Tenants', value: '10', bg: '#fff3e6', color: '#f08c00', icon: AccessTime },
  { label: 'Subscriptions At Risk', value: '6', bg: '#ffeceb', color: '#e5383b', icon: WarningAmberOutlined },
  { label: 'Plan Usage Alerts', value: '14', bg: '#f3eeff', color: '#8b5cf6', icon: LayersOutlined },
  { label: 'Platform Availability', value: '99.9%', bg: '#e3fafa', color: '#0cb5b5', icon: BarChartOutlined },
]

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const totalTenants = [40, 47, 49, 54, 57, 63, 72, 78, 90, 100, 112, 125]
const activeSubs = [23, 33, 34, 37, 40, 46, 53, 62, 72, 80, 95, 107]

const distribution = [
  { name: 'Starter', count: 40, pct: '31%', color: '#1677ff' },
  { name: 'Professional', count: 46, pct: '36%', color: '#2db55d' },
  { name: 'Enterprise', count: 28, pct: '22%', color: '#f5a623' },
  { name: 'Custom', count: 14, pct: '11%', color: '#a855f7' },
]

const health = [
  { name: 'APIs', status: 'Operational' },
  { name: 'Database', status: 'Operational' },
  { name: 'Queues', status: 'Operational' },
  { name: 'File Storage', status: 'Operational' },
  { name: 'Authentication', status: 'Degraded (1)' },
  { name: 'Integrations', status: 'Operational' },
]

const tenants = [
  { name: 'ABC Corporation', code: 'ORG-001', plan: 'Enterprise', status: 'Active', users: '420 / 500', vendors: '1,240 / 1,500', used: 368, total: 500, renewal: 'Dec 31, 2026' },
  { name: 'Global Pharma Ltd.', code: 'ORG-002', plan: 'Professional', status: 'Active', users: '168 / 250', vendors: '620 / 800', used: 182, total: 250, renewal: 'Dec 20, 2026' },
  { name: 'Prime Logistics', code: 'ORG-003', plan: 'Starter', status: 'Trial (12 days)', users: '12 / 50', vendors: '28 / 100', used: 6, total: 50, renewal: '—' },
  { name: 'City Build & Infra', code: 'ORG-004', plan: 'Enterprise', status: 'At Risk', users: '480 / 500', vendors: '1,420 / 1,500', used: 470, total: 500, renewal: 'Nov 30, 2026' },
  { name: 'EverGreen Energy', code: 'ORG-005', plan: 'Professional', status: 'Suspended', users: '0 / 250', vendors: '0 / 800', used: 210, total: 250, renewal: '—' },
  { name: 'Delta Trading Co.', code: 'ORG-006', plan: 'Starter', status: 'Expired', users: '56 / 50', vendors: '120 / 100', used: 58, total: 50, renewal: 'Oct 15, 2026' },
]

const usageAlerts = [
  { org: 'City Build & Infra', text: 'User limit at 96% (480 / 500)', tag: 'Users', icon: ApartmentOutlined, tone: 'red' },
  { org: 'Delta Trading Co.', text: 'Storage limit exceeded (116%)', tag: 'Storage', icon: LayersOutlined, tone: 'red' },
  { org: 'ABC Corporation', text: 'Vendor limit at 83% (1,240 / 1,500)', tag: 'Vendors', icon: ApartmentOutlined, tone: 'orange' },
]

const lifecycle = [
  { org: 'Global Pharma Ltd.', text: 'Renews in 24 days (Dec 20, 2026)', tag: 'Renewal', tone: 'green' },
  { org: 'City Build & Infra', text: 'Renews in 4 days (Nov 30, 2026)', tag: 'Expiring', tone: 'orange' },
  { org: 'Delta Trading Co.', text: 'Subscription expired (Oct 15, 2026)', tag: 'Expired', tone: 'red' },
]

const activity = [
  { text: 'New tenant onboarded: Prime Logistics (ORG-003)', time: '10 minutes ago', color: '#2db55d' },
  { text: 'Subscription updated: ABC Corporation → Enterprise', time: '32 minutes ago', color: '#7c3aed' },
  { text: 'User role updated: Mehedi Hasan (Platform Admin)', time: '1 hour ago', color: '#1677ff' },
  { text: 'Plan settings modified: Professional (limit updates)', time: '2 hours ago', color: '#1677ff' },
  { text: 'API access enabled: EverGreen Energy (ORG-005)', time: '3 hours ago', color: '#f08c00' },
]

const attention = [
  { title: 'Authentication service degraded', text: 'Increased response time (1 incident)', tag: 'Incident', tone: 'red' },
  { title: '3 tenants with overdue renewals', text: 'Action required to avoid service disruption', tag: 'Action', tone: 'orange' },
  { title: '2 storage limit violations', text: 'Tenants are over their allocated storage', tag: 'Review', tone: 'orange' },
  { title: '1 subscription change request', text: 'Pending approval for plan upgrade', tag: 'Pending', tone: 'blue' },
]

const quickActions = [
  { title: 'Add Organization', text: 'Onboard a new tenant', href: '/organizations', icon: ApartmentOutlined },
  { title: 'Manage Plans', text: 'Create or update subscription plans', href: '/subscription-plans', icon: LayersOutlined },
  { title: 'Review Suspensions', text: 'View and manage suspended tenants', href: '/organizations', icon: ErrorOutline },
  { title: 'View Audit Trail', text: 'Check platform administration logs', href: '/audit-logs', icon: DescriptionOutlined },
]

const tone: Record<string, { bg: string; fg: string }> = {
  red: { bg: '#ffe6e4', fg: '#d92d20' },
  orange: { bg: '#fff0dc', fg: '#e07b00' },
  green: { bg: '#e3f7ea', fg: '#1b9a4b' },
  blue: { bg: '#e3efff', fg: '#1d63d8' },
}

function CardHeader({ icon: Icon, title, sub, link }: { icon: React.ElementType; title: string; sub?: string; link?: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
      <Box sx={{ display: 'flex', gap: 1.2 }}>
        <Icon sx={{ color: '#1677ff', mt: 0.3 }} />
        <Box>
          <Typography fontWeight={600}>{title}</Typography>
          {sub && <Typography variant="caption" color="text.secondary">{sub}</Typography>}
        </Box>
      </Box>
      {link && (
        <Typography fontSize={11} fontWeight={600} color="primary" sx={{ whiteSpace: 'nowrap' }}>
          {link} →
        </Typography>
      )}
    </Box>
  )
}

function Tag({ label, t }: { label: string; t: string }) {
  return <Chip size="small" label={label} sx={{ bgcolor: tone[t].bg, color: tone[t].fg, borderRadius: 1, fontSize: 11, height: 22, minWidth: 64 }} />
}

const planColor: Record<string, { bg: string; fg: string }> = {
  Enterprise: { bg: '#efe7ff', fg: '#7c3aed' },
  Professional: { bg: '#e3efff', fg: '#1d63d8' },
  Starter: { bg: '#e3efff', fg: '#1d63d8' },
}

const statusColor = (s: string) =>
  s.startsWith('Active')
    ? { bg: '#e3f7ea', fg: '#1b9a4b' }
    : s.startsWith('Trial') || s === 'At Risk'
      ? { bg: '#fff0dc', fg: '#e07b00' }
      : s === 'Expired'
        ? { bg: '#f0f1f5', fg: '#6b7280' }
        : { bg: '#ffe6e4', fg: '#d92d20' }

const avatarColors = ['#4f9cf9', '#e86fb0', '#f5a623', '#2db55d', '#1ec8c8', '#8b5cf6']

const card = { p: 2.5, borderRadius: 3, boxShadow: '0 1px 4px rgba(16,24,40,0.06)' }

/* ---------- charts ---------- */

function GrowthChart() {
  const W = 620
  const H = 260
  const L = 36
  const R = 10
  const T = 10
  const B = 28
  const max = 140
  const x = (i: number) => L + (i * (W - L - R)) / (months.length - 1)
  const y = (v: number) => T + (1 - v / max) * (H - T - B)
  const line = (d: number[]) => d.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
  const area = (d: number[]) => `${line(d)} L${x(d.length - 1)},${y(0)} L${x(0)},${y(0)} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1677ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1677ff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="gGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2db55d" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#2db55d" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {[0, 20, 40, 60, 80, 100, 120, 140].map((g) => (
        <g key={g}>
          <line x1={L} x2={W - R} y1={y(g)} y2={y(g)} stroke="#eef0f4" />
          <text x={L - 8} y={y(g) + 3} fontSize="9" textAnchor="end" fill="#6b7280">
            {g}
          </text>
        </g>
      ))}
      {months.map((m, i) => (
        <text key={m} x={x(i)} y={H - 8} fontSize="9" textAnchor="middle" fill="#6b7280">
          {m}
        </text>
      ))}
      <path d={area(totalTenants)} fill="url(#gBlue)" />
      <path d={area(activeSubs)} fill="url(#gGreen)" />
      <path d={line(totalTenants)} fill="none" stroke="#1677ff" strokeWidth="1.5" />
      <path d={line(activeSubs)} fill="none" stroke="#2db55d" strokeWidth="1.5" />
      {totalTenants.map((v, i) => <circle key={`t${i}`} cx={x(i)} cy={y(v)} r="2.5" fill="#1677ff" />)}
      {activeSubs.map((v, i) => <circle key={`a${i}`} cx={x(i)} cy={y(v)} r="2.5" fill="#2db55d" />)}
    </svg>
  )
}

function Donut() {
  const r = 70
  const c = 2 * Math.PI * r
  const total = distribution.reduce((s, d) => s + d.count, 0)
  let offset = 0
  return (
    <Box sx={{ position: 'relative', width: 190, height: 190, flexShrink: 0 }}>
      <svg viewBox="0 0 190 190" width="190" height="190" style={{ transform: 'rotate(-90deg)' }}>
        {distribution.map((d) => {
          const len = (d.count / total) * c
          const seg = (
            <circle
              key={d.name}
              cx="95"
              cy="95"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="26"
              strokeDasharray={`${len - 2} ${c - len + 2}`}
              strokeDashoffset={-offset}
            />
          )
          offset += len
          return seg
        })}
      </svg>
      <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h4" fontWeight={700} lineHeight={1}>
          {total}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Tenants
        </Typography>
      </Box>
    </Box>
  )
}

/* ---------- page ---------- */

export default function Home() {
  const [q, setQ] = useState('')
  const [plan, setPlan] = useState('All')
  const [status, setStatus] = useState('All')

  const rows = useMemo(
    () =>
      tenants.filter(
        (t) =>
          (plan === 'All' || t.plan === plan) &&
          (status === 'All' || t.status.startsWith(status)) &&
          (t.name + t.code).toLowerCase().includes(q.toLowerCase()),
      ),
    [q, plan, status],
  )

  return (
    <>
      <Breadcrumbs sx={{ fontSize: 12 }}>
        <Typography fontSize={12} color="text.secondary">Platform Administration</Typography>
        <Typography fontSize={12}>Dashboard</Typography>
      </Breadcrumbs>
      <Typography variant="h4" fontWeight={700} sx={{ mt: 0.5 }}>
        Super Admin Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Monitor tenants, subscriptions, platform usage, and operational health across OXiVMS.
      </Typography>

      {/* stat tiles */}
      <Paper sx={{ ...card, mb: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)', xl: 'repeat(6, 1fr)' }, gap: 1.5 }}>
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <Box key={s.label} sx={{ bgcolor: s.bg, borderRadius: 2.5, p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Avatar sx={{ bgcolor: s.solid ?? '#fff', color: s.color, width: 44, height: 44 }}>
                  <Icon />
                </Avatar>
                <Box>
                  <Typography variant="h5" fontWeight={700} lineHeight={1.1}>
                    {s.value}
                  </Typography>
                  <Typography sx={{ fontSize: 12 }}>{s.label}</Typography>
                </Box>
              </Box>
            )
          })}
        </Box>
      </Paper>

      {/* charts */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.6fr 1.2fr 1fr' }, gap: 2, mb: 2 }}>
        <Paper sx={card}>
          <Typography fontWeight={600}>Tenant Growth & Subscription Trends</Typography>
          <Typography variant="caption" color="text.secondary">
            Organization onboarding and subscription status over the last 12 months.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, fontSize: 10, mt: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#1677ff' }} /> Total Tenants
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#2db55d' }} /> Active Subscriptions
            </Box>
          </Box>
          <GrowthChart />
        </Paper>

        <Paper sx={card}>
          <Typography fontWeight={600} sx={{ mb: 2 }}>Subscription Distribution</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Donut />
            <Box>
              {distribution.map((d) => (
                <Box key={d.name} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.2, fontSize: 12 }}>
                  <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: d.color }} />
                  <Box sx={{ width: 80 }}>{d.name}</Box>
                  <Box sx={{ width: 24, fontWeight: 600 }}>{d.count}</Box>
                  <Box color="text.secondary">{d.pct}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Paper>

        <Paper sx={card}>
          <Typography fontWeight={600}>Platform Health</Typography>
          <Typography variant="caption" color="text.secondary">
            Real-time status of key platform services.
          </Typography>
          <Box sx={{ mt: 1.5 }}>
            {health.map((h) => {
              const ok = h.status === 'Operational'
              return (
                <Box key={h.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.1, borderBottom: '1px solid #f0f1f5', fontSize: 12 }}>
                  <Typography fontSize={12}>{h.name}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: ok ? '#1b9a4b' : '#e07b00', fontSize: 11 }}>
                    {ok ? <CheckCircle sx={{ fontSize: 15 }} /> : <ErrorOutline sx={{ fontSize: 15 }} />}
                    {h.status}
                  </Box>
                </Box>
              )
            })}
          </Box>
        </Paper>
      </Box>

      {/* directory */}
      <Paper sx={card}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 1.5 }}>
          <Box>
            <Typography fontWeight={600}>Tenant Directory / Organizations</Typography>
            <Typography variant="caption" color="text.secondary">
              All organizations using OXiVMS and their subscription overview.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <TextField size="small" placeholder="Search organization..." value={q} onChange={(e) => setQ(e.target.value)} sx={{ '& input': { fontSize: 12 } }} />
            <Select size="small" value={plan} onChange={(e) => setPlan(e.target.value)} sx={{ fontSize: 12, minWidth: 120 }}>
              {['All', 'Starter', 'Professional', 'Enterprise'].map((p) => (
                <MenuItem key={p} value={p}>Plan: {p}</MenuItem>
              ))}
            </Select>
            <Select size="small" value={status} onChange={(e) => setStatus(e.target.value)} sx={{ fontSize: 12, minWidth: 120 }}>
              {['All', 'Active', 'Trial', 'At Risk'].map((s) => (
                <MenuItem key={s} value={s}>Status: {s}</MenuItem>
              ))}
            </Select>
            <Button variant="outlined" startIcon={<FilterAltOutlined />} sx={{ textTransform: 'none' }}>
              Filters
            </Button>
          </Box>
        </Box>

        <Box sx={{ overflowX: 'auto' }}>
          <Table size="small" sx={{ minWidth: 900 }}>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f3f6fb', '& th': { fontWeight: 600, fontSize: 12, border: 0 } }}>
                <TableCell>Organization (Company)</TableCell>
                <TableCell>Plan</TableCell>
                <TableCell>Subscription Status</TableCell>
                <TableCell>Users / Limit</TableCell>
                <TableCell>Vendors / Limit</TableCell>
                <TableCell colSpan={2}>Storage Usage</TableCell>
                <TableCell>Renewal Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((t, i) => {
                const pct = Math.round((t.used / t.total) * 100)
                const sc = statusColor(t.status)
                const pc = planColor[t.plan]
                return (
                  <TableRow key={t.code} sx={{ '& td': { fontSize: 12 } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 32, height: 32, fontSize: 12, bgcolor: avatarColors[i % avatarColors.length] }}>
                          {t.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography fontSize={12} fontWeight={600}>{t.name}</Typography>
                          <Typography fontSize={10} color="text.secondary">{t.code}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip size="small" label={t.plan} sx={{ bgcolor: pc.bg, color: pc.fg, borderRadius: 1, fontSize: 11, height: 22, minWidth: 80 }} />
                    </TableCell>
                    <TableCell>
                      <Chip size="small" label={t.status} sx={{ bgcolor: sc.bg, color: sc.fg, borderRadius: 1, fontSize: 11, height: 22 }} />
                    </TableCell>
                    <TableCell>{t.users}</TableCell>
                    <TableCell>{t.vendors}</TableCell>
                    <TableCell sx={{ minWidth: 130 }}>
                      <Typography fontSize={9} color="text.secondary">{t.used} GB / {t.total} GB</Typography>
                      <LinearProgress variant="determinate" value={Math.min(pct, 100)} color={pct > 90 ? 'error' : 'primary'} sx={{ height: 4, borderRadius: 2 }} />
                    </TableCell>
                    <TableCell sx={{ color: pct > 90 ? '#d92d20' : undefined }}>{pct}%</TableCell>
                    <TableCell>{t.renewal}</TableCell>
                    <TableCell>
                      <IconButton size="small"><MoreHoriz /></IconButton>
                    </TableCell>
                  </TableRow>
                )
              })}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 4 }}>No organizations found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      {/* bottom widgets */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.1fr) minmax(0, 1fr) minmax(0, 0.75fr)' },
          gap: 2,
          mt: 2,
        }}
      >
        <Paper sx={card}>
          <CardHeader icon={WarningAmberOutlined} title="Usage & Entitlement Alerts" sub="Tenants nearing or exceeding their plan limits." link="View All Alerts" />
          {usageAlerts.map((a) => {
            const Icon = a.icon
            return (
              <Box key={a.org} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.2, borderTop: '1px solid #f0f1f5' }}>
                <Avatar sx={{ bgcolor: '#eef0ff', color: '#6d5de6', width: 34, height: 34 }}><Icon fontSize="small" /></Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontSize={13} fontWeight={600}>{a.org}</Typography>
                  <Typography fontSize={11} color="text.secondary">{a.text}</Typography>
                </Box>
                <Tag label={a.tag} t={a.tone} />
              </Box>
            )
          })}
        </Paper>

        <Paper sx={card}>
          <CardHeader icon={EventNoteOutlined} title="Subscription Lifecycle" sub="Expiring, renewal and plan change activities." link="View All" />
          {lifecycle.map((l) => (
            <Box key={l.org} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.2, mb: 1, border: '1px solid #eef0f4', borderRadius: 2 }}>
              <Avatar sx={{ bgcolor: '#e3efff', color: '#1677ff', width: 34, height: 34 }}><ApartmentOutlined fontSize="small" /></Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Typography fontSize={13} fontWeight={600}>{l.org}</Typography>
                <Typography fontSize={11} color="text.secondary">{l.text}</Typography>
              </Box>
              <Tag label={l.tag} t={l.tone} />
            </Box>
          ))}
        </Paper>

        <Paper sx={{ ...card, gridColumn: { md: 3 }, gridRow: { md: '1 / span 2' }, alignSelf: 'start' }}>
          <CardHeader icon={RocketLaunchOutlined} title="Quick Actions" />
          {quickActions.map((q) => {
            const Icon = q.icon
            return (
              <Box
                key={q.title}
                component={Link}
                href={q.href}
                sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, mb: 1.2, border: '1px solid #eef0f4', borderRadius: 2, textDecoration: 'none', color: 'inherit', '&:hover': { bgcolor: '#f5f8ff' } }}
              >
                <Icon sx={{ color: '#1677ff' }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontSize={13} fontWeight={600}>{q.title}</Typography>
                  <Typography fontSize={11} color="text.secondary">{q.text}</Typography>
                </Box>
                <ArrowForward sx={{ fontSize: 16 }} />
              </Box>
            )
          })}
        </Paper>

        <Paper sx={card}>
          <CardHeader icon={HistoryOutlined} title="Recent Platform Activity" sub="Latest platform-level activities and changes." link="View All Logs" />
          <Box sx={{ border: '1px solid #eef0f4', borderRadius: 2 }}>
            {activity.map((a, i) => (
              <Box key={a.text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.2, borderTop: i ? '1px solid #f0f1f5' : 0 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: a.color, flexShrink: 0 }} />
                <Typography fontSize={12} sx={{ flexGrow: 1 }}>{a.text}</Typography>
                <Typography fontSize={10} color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>{a.time}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        <Paper sx={card}>
          <CardHeader icon={WarningAmberOutlined} title="Operational Attention" sub="Platform issues, failures or pending actions." link="View All Issues" />
          <Box sx={{ border: '1px solid #eef0f4', borderRadius: 2 }}>
            {attention.map((a, i) => (
              <Box key={a.title} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.2, borderTop: i ? '1px solid #f0f1f5' : 0 }}>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontSize={12} fontWeight={600}>{a.title}</Typography>
                  <Typography fontSize={11} color="text.secondary">{a.text}</Typography>
                </Box>
                <Tag label={a.tag} t={a.tone} />
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>
    </>
  )
}
