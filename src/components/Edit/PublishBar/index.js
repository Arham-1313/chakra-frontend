import * as React from 'react'

import { Box, Snackbar } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useStyles } from './PublishBar.module.css'
import Router from 'next/router'
import { useDispatch } from 'react-redux'
import { publishPage } from '../../../../redux/actions/Edit'
// import { Snackbar } from '@material-ui/core'
import MuiAlert from '@material-ui/lab/Alert'

const PUBLISH_SUCCESS = 200
const DRAFT_NOT_FOUND = 404

export default function PublishBar(props) {
  const classes = useStyles()
  const dispatch = useDispatch()
  const [publishLoading, setPublishLoading] = React.useState(false)
  const [publishState, setPublishState] = React.useState(PUBLISH_SUCCESS)
  const [showToast, setShowToast] = React.useState(false)

  function Alert(props) {
    switch (publishState) {
      case PUBLISH_SUCCESS:
        return (
          <MuiAlert
            onClose={handleClose}
            severity='success'
            elevation={6}
            variant='filled'
          >
            Published Page successfully
          </MuiAlert>
        )
      case DRAFT_NOT_FOUND:
        return (
          <MuiAlert
            onClose={handleClose}
            severity='warning'
            elevation={6}
            variant='filled'
          >
            Please edit and save something to Publish the page
          </MuiAlert>
        )
      default:
        return (
          <MuiAlert
            onClose={handleClose}
            severity='error'
            elevation={6}
            variant='filled'
          >
            Publish Page failed
          </MuiAlert>
        )
    }
  }

  const vertical = 'center'
  const horizontal = 'center'

  const handleClose = () => {
    setShowToast(false)
  }

  const handlePublish = (event) => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, (status) => {
        setPublishState(status)
        setPublishLoading(false)
        setShowToast(true)
      })
    )
  }

  React.useEffect(() => {}, [showToast])

  return (
    <Box className={classes.bar}>
      <Box className={classes.saveAndExitBox}>
        <StyledButton
          variant='outlined'
          onClick={e => {
            window.open(
              `/manage/${props.pageId}`,
              e.ctrlKey ? '_blank' : '_self'
            )
          }}
        >
          Manage
        </StyledButton>
      </Box>
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <StyledButton
            onClick={e => {
              window.open(
                `/preview/${props.pageId}`,
                e.ctrlKey ? '_blank' : '_self'
              )
            }}
            variant='outlined'
          >
            Preview
          </StyledButton>
          <StyledButton
            disabled={publishLoading}
            variant='contained'
            onClick={handlePublish}
          >
            Publish
          </StyledButton>
          <Snackbar
            anchorOrigin={{ vertical, horizontal }}
            open={showToast}
            autoHideDuration={3000}
            onClose={handleClose}
          >
            <Alert onClose={handleClose} />
          </Snackbar>
        </StyledButtonGroup>
      </Box>
    </Box>
  )
}
