import React from 'react'
import Box from '@mui/material/Box'
import useStyles, { typography, footerImg } from './Footer.module.css'
import Typography from '@mui/material/Typography'
import GuideIcon from '../../../../public/assets/icons/guide.svg'
import HeartIcon from '../../../../public/assets/icons/heart.svg'
import SiteMapIcon from '../../../../public/assets/icons/sitemap.svg'
import WebsiteIcon from '../../../../public/assets/icons/website.svg'

function Footer() {
    const classes = useStyles()
    return (
        <Box fullWidth className={classes.footerContainer}>
            <Box className={classes.footerItem}>
                <Box className={classes.footerItemItem}>
                    <GuideIcon width={20} height={20} />
                    <Typography variant='h6' component='p' sx={typography}>
                        Guide
                    </Typography>
                </Box>
                <Box className={classes.footerItemItem} style={{ marginLeft: '3rem' }}>
                    <WebsiteIcon width={21} height={17} />
                    <Typography variant='h6' component='p' sx={typography}>
                        Website
                    </Typography>
                </Box>
                <Box className={classes.footerItemItem} style={{ marginLeft: '3rem' }}>
                    <SiteMapIcon width={22} height={23} />
                    <Typography variant='h6' component='p' sx={typography}>
                        Sitemap
                    </Typography>
                </Box>
            </Box>

            <Box className={classes.footerItemItem} style={{ marginRight: '5rem' }}>
                <HeartIcon width={25} height={23} />
                <Typography variant='h6' component='p' sx={footerImg}>
                    Contact IMG
                </Typography>
            </Box>
        </Box>
    )
}

export default Footer
