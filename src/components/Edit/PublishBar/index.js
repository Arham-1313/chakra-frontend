import * as React from 'react'

import { Box } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useStyles } from './PublishBar.module.css'
export default function PublishBar () {
  const classes = useStyles()
  return (
    <Box className={classes.bar}>
      <StyledButton variant='outlined'>Save and Exit</StyledButton>
      <StyledButtonGroup>
        <StyledButton variant='outlined'>Preview</StyledButton>
        <StyledButton variant='contained'>Publish</StyledButton>
      </StyledButtonGroup>
    </Box>
  )
}
