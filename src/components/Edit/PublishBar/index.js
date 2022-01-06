import * as React from 'react'

import { Box } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useStyles } from './PublishBar.module.css'
import Router from 'next/router'
import { useDispatch, useSelector } from 'react-redux'

export default function PublishBar (props) {
  const classes = useStyles()
  const dispath = useDispatch()
  const editStore = useSelector(store => store.edit)
  return (
    <Box className={classes.bar}>
      <Box className={classes.saveAndExitBox}>
        <StyledButton
          variant='outlined'
          onClick={() => {
            Router.push(`/home/`)
          }}
        >
          Exit
        </StyledButton>
      </Box>
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <StyledButton
            onClick={() => {
              Router.push(`/preview/${props.pageId}`)
            }}
            variant='outlined'
          >
            Preview
          </StyledButton>
          <StyledButton variant='contained'>Publish</StyledButton>
        </StyledButtonGroup>
      </Box>
    </Box>
  )
}
