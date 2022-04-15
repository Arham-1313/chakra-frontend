import React from 'react'
import useStyles from './Footer.module.css'
import Typography from '@material-ui/core/Typography'
import GuideIcon from '../../../../public/assets/icons/guide.svg'
import HeartIcon from '../../../../public/assets/icons/heart.svg'
import SiteMapIcon from '../../../../public/assets/icons/sitemap.svg'
import WebsiteIcon from '../../../../public/assets/icons/website.svg'
import Box from '@material-ui/core/Box'
import clsx from 'clsx'

function Footer () {
  const classes = useStyles()
  const openGuide = () => {
    window.open('https://channeli.in/media/chakra_guide.pdf', '_blank')
  }

  const openWebsite = () => {
    window.open('https://www.iitr.ac.in', '_blank')
  }

  return (
    <Box fullwidth='true' className={classes.footerContainer}>
      <Box className={classes.footerItem}>
        <Box
          className={classes.footerItemItem}
          onClick={openGuide}
          style={{ cursor: 'pointer' }}
        >
          <GuideIcon width={20} height={20} />
          <Typography variant='h6' component='p' className={classes.typography}>
            Guide
          </Typography>
        </Box>
        <Box
          className={classes.footerItemItem}
          style={{ marginLeft: '3rem', cursor: 'pointer' }}
          onClick={openWebsite}
        >
          <WebsiteIcon width={21} height={17} />
          <Typography variant='h6' component='p' className={classes.typography}>
            Website
          </Typography>
        </Box>
        <Box className={classes.footerItemItem} style={{ marginLeft: '3rem' }}>
          <SiteMapIcon width={22} height={23} />
          <Typography variant='h6' component='p' className={classes.typography}>
            Sitemap
          </Typography>
        </Box>
      </Box>

      <Box className={classes.footerItemItem} style={{ marginRight: '5rem' }}>
        <HeartIcon width={25} height={23} />
        <Typography
          variant='h6'
          component='p'
          className={clsx(classes.footerImg, classes.typography)}
          onClick={() => (window.location = 'mailto:img@iitr.ac.in')}
        >
          Contact IMG
        </Typography>
      </Box>
    </Box>
  )
}

export default Footer
