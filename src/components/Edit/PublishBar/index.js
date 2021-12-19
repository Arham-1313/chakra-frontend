import * as React from 'react'

import { Box, Button } from '@mui/material'
import { button, buttonGroup } from '../../../../styles/button.module.css'

export default function PublishBar () {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
      }}
    >
      <Button variant='outlined' sx={button}>
        Save and Exit
      </Button>
      <Box sx={buttonGroup}>
        <Button variant='outlined' sx={button}>
          Preview
        </Button>
        <Button variant='contained' sx={button}>
          Publish
        </Button>
      </Box>
    </Box>
  )
}
