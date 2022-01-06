import { Box, Typography, Button } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos'
import InsertLinkIcon from '@material-ui/icons/InsertLink'
import useStyles from './viewComp.module.css'
import LaptopIcon from '@material-ui/icons/Laptop'
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid'
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchData } from '../../../redux/actions/Preview/index'
import Component404 from '../common/Component404'
import { getLinkForPageUrl } from '../../../redux/urls'
import { apiClient } from '../../utils/apiClient'

function Iframe(props) {
  const classes = useStyles()
  useEffect(() => {
    console.log('Iframe rendering', props.src)
  })

  return (
    <div>
      <iframe src={props.src} className={classes.iframe} />
    </div>
  )
}

function PreviewComp(props) {
  const [errorfetching, setErrorFetching] = React.useState(false)
  const [htmlBlobUrl, setHtmlBlobUrl] = React.useState('')
  const [spNode, setSpNode] = React.useState('')
  const [pNode, setPNode] = React.useState('')
  const [link, setLink] = React.useState('')
  const [title, setTitle] = React.useState('')
  const previewStore = useSelector(state => state.preview)
  const dispatch = useDispatch()

  const fetchLink = async pageId => {
    try {
      const res = await apiClient.get(getLinkForPageUrl(pageId), {
        withCredentials: true,
      })
      const data = res.data
      setSpNode(data['special_node'])
      setPNode(data['parent_node'])
      setLink(data['link'])
      setTitle(data['title'])
    } catch (err) {
      setErrorFetching(true)
      console.log(err)
    }
  }

  useEffect(() => {
    dispatch(
      fetchData(props.pageId, status => {
        if (status !== 200) {
          setErrorFetching(true)
        } else {
          fetchLink(props.pageId)
        }
      })
    )
  }, [props.pageId])

  const getGeneratedPageURL = (code, type) => {
    const blob = new Blob([code], { type })
    const url = URL.createObjectURL(blob)
    setHtmlBlobUrl(url)
  }

  useEffect(() => {
    if (previewStore.loading === false) {
      console.log(`${previewStore.data}`)
      getGeneratedPageURL(`${previewStore.data}`, 'text/html')
    }
  }, [previewStore.loading])

  useEffect(() => {
    console.log('Iframe src', htmlBlobUrl)
    console.log('URL', htmlBlobUrl)
  }, [htmlBlobUrl])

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
          <Box className={previewStyles.titleBlock}>
            <Box className={previewStyles.titleLeft}>
              <ArrowBackIcon className={previewStyles.arrowBack} />
              <span className={previewStyles.space1} />
              <Box className={previewStyles.titleGroup}>
                <Typography className={previewStyles.specialNode}>
                  {spNode !== '' && spNode}
                </Typography>
                <ArrowForwardIosIcon className={previewStyles.arrowFront} />
                <Typography className={previewStyles.parentNode}>
                  {pNode !== '' && pNode}
                </Typography>
                <ArrowForwardIosIcon className={previewStyles.arrowFront} />
                <Typography className={previewStyles.pageTitle}>
                  {title}
                </Typography>
              </Box>
            </Box>
            <Box className={previewStyles.titleRight}>
              <InsertLinkIcon className={previewStyles.arrowFront} />
              <span className={previewStyles.space2} />
              <Typography className={previewStyles.pageLink}>
                {link !== '' && link}
              </Typography>
            </Box>
          </Box>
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
