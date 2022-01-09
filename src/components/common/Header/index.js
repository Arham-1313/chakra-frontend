import React from 'react'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos'
import InsertLinkIcon from '@material-ui/icons/InsertLink'
import { Box, Typography } from '@material-ui/core'
import useStyles from './Header.module.css'
import { useRouter } from 'next/router'

const Header = ({ special_node, parent_node, title, link }) => {
  const previewStyles = useStyles()
  const router = useRouter()
  return (
    <Box className={previewStyles.titleBlock}>
      <Box className={previewStyles.titleLeft}>
        <ArrowBackIcon
          className={previewStyles.arrowBack}
          onClick={() => {
            router.back()
          }}
        />
        <span className={previewStyles.space1} />
        <Box className={previewStyles.titleGroup}>
          <Typography className={previewStyles.specialNode}>
            {special_node}
          </Typography>
          <ArrowForwardIosIcon className={previewStyles.arrowFront} />
          <Typography className={previewStyles.parentNode}>
            {parent_node}
          </Typography>
          <ArrowForwardIosIcon className={previewStyles.arrowFront} />
          <Typography className={previewStyles.pageTitle}>{title}</Typography>
        </Box>
      </Box>
      <Box className={previewStyles.titleRight}>
        <InsertLinkIcon className={previewStyles.arrowFront} />
        <span className={previewStyles.space2} />
        <Typography
          className={previewStyles.pageLink}
          onClick={() => {
            window.open(link, '_blank')
          }}
        >
          {link}
        </Typography>
      </Box>
    </Box>
  )
}

export default Header
