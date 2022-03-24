import * as React from 'react'

import { Box, Snackbar } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useStyles } from './PublishBar.module.css'
import { useDispatch } from 'react-redux'
import { publishPage } from '../../../../redux/actions/Edit'
import { useToast } from '../../../hooks/toastProvider'
import Link from 'next/link'

const PUBLISH_SUCCESS = 200
const DRAFT_NOT_FOUND = 404

export default function PublishBar(props) {
  const classes = useStyles()
  const { generateToast } = useToast()
  const dispatch = useDispatch()

  const [publishLoading, setPublishLoading] = React.useState(false)
  const [publishState, setPublishState] = React.useState(PUBLISH_SUCCESS)

  const showToast = status => {
    switch (status) {
      case PUBLISH_SUCCESS:
        generateToast('success', 'Published Page successfully')
        break
      case DRAFT_NOT_FOUND:
        generateToast(
          'warning',
          'Please edit and save something to Publish the page'
        )
      default:
        generateToast('error', 'Publish Page failed')
        break
    }
  }

  const handlePublish = event => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, status => {
        setPublishState(status)
        setPublishLoading(false)
        showToast(status)
      })
    )
  }

  React.useEffect(() => {}, [showToast])

  return (
    <Box className={classes.bar}>
      <Box className={classes.saveAndExitBox}>
        <Link href={`/manage/${props.pageId}`}>
          <a>
            <StyledButton variant='outlined'>Manage</StyledButton>
          </a>
        </Link>
      </Box>
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <Link href={`/preview/${props.pageId}`}>
            <a>
              <StyledButton variant='outlined'>Preview</StyledButton>
            </a>
          </Link>
          <StyledButton
            disabled={publishLoading}
            variant='contained'
            onClick={handlePublish}
          >
            Publish
          </StyledButton>
        </StyledButtonGroup>
      </Box>
    </Box>
  )
}
