import React from 'react'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos'
import InsertLinkIcon from '@material-ui/icons/InsertLink'
import { Box, Typography } from '@material-ui/core'
import useStyles from './Header.module.css'
import { useRouter } from 'next/router'
import { getPageInfo } from '../../../../redux/actions/Common'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'

const Header = props => {
  const previewStyles = useStyles()
  const router = useRouter()
  const dispatch = useDispatch()
  const pageInfo = useSelector(state => state.common.pageInfo)

  const callback = res => {
    if (res !== 200) {
      console.log(res)
    }
  }
  React.useEffect(() => {
    if (props.pageId !== null) {
      dispatch(getPageInfo(props.pageId))
    }
  }, [props.pageId])
  // React.useEffect(() => {
  //   const { pageId } = props
  //   console.log("In USE EFFECT")
  //   if (typeof pageId !== 'undefined' && pageInfo === {}) {
  //     console.log("Calling")
  //     dispatch(getPageInfo(pageId, callback))
  //   } else {
  //     console.log("No req")
  //   }
  // }, [])

  const renderParents = () => {
    let parents = []
    if (pageInfo !== null && pageInfo !== undefined) {
      parents = pageInfo.parents.split('/')
      parents.shift()
    }
    return (
      <>
        {parents.map(parent => {
          return (
            <>
              <Typography className={previewStyles.specialNode}>
                {parent}
              </Typography>
              <ArrowForwardIosIcon className={previewStyles.arrowFront} />
            </>
          )
        })}
      </>
    )
  }
  return (
    <Box className={previewStyles.titleBlock}>
      {pageInfo && (
        <>
          <Box className={previewStyles.titleLeft}>
            <ArrowBackIcon
              className={previewStyles.arrowBack}
              onClick={() => {
                router.back()
              }}
            />
            <span className={previewStyles.space1} />
            <Box className={previewStyles.titleGroup}>
              {/* <Typography className={previewStyles.specialNode}>
            {special_node}
          </Typography>
          <ArrowForwardIosIcon className={previewStyles.arrowFront} />
          <Typography className={previewStyles.parentNode}>
            {parent_node}
          </Typography>
          <ArrowForwardIosIcon className={previewStyles.arrowFront} /> */}
              {renderParents()}
              <Typography className={previewStyles.pageTitle}>
                {pageInfo.title}
              </Typography>
            </Box>
          </Box>
          <Box className={previewStyles.titleRight}>
            <InsertLinkIcon className={previewStyles.arrowFront} />
            <span className={previewStyles.space2} />
            <Link href={pageInfo.link}>
              <a target={'_blank'}>
                <Typography className={previewStyles.pageLink}>
                  {pageInfo.link}
                </Typography>
              </a>
            </Link>
          </Box>
        </>
      )}
    </Box>
  )
}

export default Header
