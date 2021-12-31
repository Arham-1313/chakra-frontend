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
      <Box className={classes.saveAndExitBox}>
        <StyledButton variant='outlined'>Save and Exit</StyledButton>
      </Box>
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <StyledButton variant='outlined'>Preview</StyledButton>
          <StyledButton variant='contained'>Publish</StyledButton>
        </StyledButtonGroup>
      </Box>
    </Box>
  )
}
