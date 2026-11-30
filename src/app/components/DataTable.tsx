'use client'

import { useMemo, useState } from 'react'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TablePagination from '@mui/material/TablePagination'
import TextField from '@mui/material/TextField'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'

export type Column = { key: string; label: string; status?: boolean; align?: 'left' | 'right' }
export type Row = Record<string, string | number>

const statusColor = (v: string) => {
  const s = v.toLowerCase()
  if (['active', 'paid', 'resolved', 'operational', 'success', 'enabled', 'low'].includes(s)) return 'success'
  if (['pending', 'trial', 'open', 'degraded', 'due', 'medium', 'in progress'].includes(s)) return 'warning'
  if (['suspended', 'overdue', 'failed', 'critical', 'cancelled', 'down', 'high', 'disabled'].includes(s)) return 'error'
  return 'default'
}

export default function DataTable({
  columns,
  rows,
  searchable = true,
  pageSize = 8,
}: {
  columns: Column[]
  rows: Row[]
  searchable?: boolean
  pageSize?: number
}) {
  const [q, setQ] = useState('')
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return rows
    return rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(term)))
  }, [q, rows])

  const visible = filtered.slice(page * pageSize, page * pageSize + pageSize)

  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, mb: 3, overflow: 'hidden' }}>
      {searchable && (
        <Box sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search..."
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setPage(0)
            }}
            sx={{ width: { xs: '100%', sm: 300 } }}
          />
        </Box>
      )}
      <TableContainer>
        <Table size="medium">
          <TableHead>
            <TableRow sx={{ bgcolor: 'action.hover' }}>
              {columns.map((c) => (
                <TableCell key={c.key} align={c.align} sx={{ fontWeight: 600 }}>
                  {c.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((r, i) => (
              <TableRow key={i} hover>
                {columns.map((c) => (
                  <TableCell key={c.key} align={c.align}>
                    {c.status ? (
                      <Chip size="small" label={r[c.key]} color={statusColor(String(r[c.key]))} variant="outlined" />
                    ) : (
                      r[c.key]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {visible.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  No results found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={pageSize}
        rowsPerPageOptions={[pageSize]}
      />
    </Paper>
  )
}
