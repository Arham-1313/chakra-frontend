import { Box } from '@material-ui/core'
import useStyles from './viewComp.module.css'
import LaptopIcon from '@material-ui/icons/Laptop'
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid'
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Router from 'next/router'
import { Snackbar } from '@material-ui/core'
import MuiAlert from '@material-ui/lab/Alert'
import { publishPage } from '../../../redux/actions/Edit'

import { fetchData } from '../../../redux/actions/Preview/index'
import Component404 from '../common/Component404'
import { getPageInfo } from '../../../redux/actions/Common'
import Header from '../common/Header'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'

const PUBLISH_SUCCESS = 200
const DRAFT_NOT_FOUND = 404

function Iframe(props) {
  const classes = useStyles()
  useEffect(() => {})

  return (
    <div style={{ width: props.size }}>
      <iframe
        style={{ width: props.size }}
        src={props.src}
        className={classes.iframe}
      />
    </div>
  )
}

function PreviewComp(props) {
  const [errorfetching, setErrorFetching] = React.useState(false)
  const [htmlBlobUrl, setHtmlBlobUrl] = React.useState('')
  const previewStore = useSelector(state => state.preview)
  const pageInfo = useSelector(state => state.common.pageInfo)
  const dispatch = useDispatch()
  const [publishLoading, setPublishLoading] = React.useState(false)
  const [publishState, setPublishState] = React.useState(PUBLISH_SUCCESS)
  const [showToast, setShowToast] = React.useState(false)

  const handlePublish = event => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, status => {
        setPublishState(status)
        setPublishLoading(false)
        setShowToast(true)
      })
    )
  }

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
  const handleClose = () => {
    setShowToast(false)
  }

  const vertical = 'center'
  const horizontal = 'center'

  useEffect(() => {
    if (props.pageId !== null) {
      dispatch(
        fetchData(props.pageId, status => {
          if (status !== 200) {
            setErrorFetching(true)
          }
        })
      )

      dispatch(
        getPageInfo(
          props.pageId,
          () => {},
          err => {
            setErrorFetching(true)
          }
        )
      )
    }
  }, [props.pageId, dispatch])

  const getGeneratedPageURL = (code, type) => {
    const blob = new Blob([code], { type })
    const url = URL.createObjectURL(blob)
    setHtmlBlobUrl(url)
  }

  useEffect(() => {
    if (previewStore.loading === false) {
      getGeneratedPageURL(`${previewStore.data}`, 'text/html')
    }
  }, [previewStore.loading])

  useEffect(() => {}, [htmlBlobUrl])

  const previewStyles = useStyles()

  const [size, setSize] = useState('100%', '0px')
  const laptopview = () => {
    setSize('100%')
  }
  const mobileview = () => {
    setSize('768px')
  }
  const tabletview = () => {
    setSize('1024px')
  }

  switch (errorfetching) {
    case true:
      return <Component404 />
    case false:
      return (
        <Box className={previewStyles.view}>
          <Header
            special_node={pageInfo.special_node}
            parent_node={pageInfo.parent_node}
            title={pageInfo.title}
            link={pageInfo.link}
          />
          <Box className={previewStyles.editBlock}>
            <Box className={previewStyles.displayMode}>
              <LaptopIcon
                className={previewStyles.laptop}
                onClick={laptopview}
              />
              <TabletAndroidIcon
                className={previewStyles.tab}
                onClick={tabletview}
              />
              <PhoneAndroidIcon
                className={previewStyles.phone}
                onClick={mobileview}
              />
            </Box>
            <StyledButtonGroup>
              <StyledButton
                onClick={e => {
                  window.open(
                    `/edit/${props.pageId}`,
                    e.ctrlKey ? '_blank' : '_self'
                  )
                }}
                variant='outlined'
              >
                Back to edit mode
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
          <Box className={previewStyles.htmlParser}>
            {previewStore.loading === false && (
              <Box sx={{ width: '100%' }} className={previewStyles.htmlbox}>
                <Iframe size={size} src={htmlBlobUrl} />
              </Box>
            )}
          </Box>
        </Box>
      )
  }
}

export default PreviewComp
