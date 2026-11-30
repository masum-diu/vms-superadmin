'use client'

import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

export default function Section({
  title,
  children,
}: {
  title?: string
  children: React.ReactNode
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, mb: 3 }}>
      {title && (
        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
          {title}
        </Typography>
      )}
      {children}
    </Paper>
  )
}
