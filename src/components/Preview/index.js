import { Box, Typography, Button } from '@material-ui/core'
import useStyles from './viewComp.module.css'
import LaptopIcon from '@material-ui/icons/Laptop'
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid'
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchData } from '../../../redux/actions/Preview/index'
import Component404 from '../common/Component404'
import { getPageInfo } from '../../../redux/actions/Common'
import Header from '../common/Header'

function Iframe (props) {
  const classes = useStyles()
  useEffect(() => {})

  return (
    <div>
      <iframe src={props.src} className={classes.iframe} />
    </div>
  )
}

function PreviewComp (props) {
  const [errorfetching, setErrorFetching] = React.useState(false)
  const [htmlBlobUrl, setHtmlBlobUrl] = React.useState('')
  const previewStore = useSelector(state => state.preview)
  const pageInfo = useSelector(state => state.common.pageInfo)
  const dispatch = useDispatch()

  useEffect(() => {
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
    setSize('48rem')
  }
  const tabletview = () => {
    setSize('64rem')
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
            <Box className={previewStyles.buttons}>
              <Button className={previewStyles.button1} variant='contained'>
                <Typography
                  className={previewStyles.button1Text}
                  sx='typography'
                  component='div'
                >
                  Back to edit mode
                </Typography>
              </Button>
              <Button className={previewStyles.button2} variant='contained'>
                <Typography
                  className={previewStyles.button2Text}
                  sx='typography'
                  component='div'
                >
                  Publish
                </Typography>
              </Button>
            </Box>
          </Box>
          <Box className={previewStyles.htmlParser}>
            {previewStore.loading === false && (
              <Box sx={{ width: size }} className={previewStyles.htmlbox}>
                <Iframe src={htmlBlobUrl} />
              </Box>
            )}
          </Box>
        </Box>
      )
  }
}

export default PreviewComp
