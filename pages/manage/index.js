import BasicLayout from '../../layouts/BasicLayout'
import {
  Box,
  Button,
  Grid,
  SvgIcon,
  TextField,
  Typography
} from '@material-ui/core'
import useStyles from './index.module.css'
import { colors } from '../../styles/colors.module.css'
import LeftArrowIcon from '../../public/assets/icons/leftArrow.svg'
import DeleteIcon from '../../public/assets/icons/delete.svg'
import AddImageIcon from '../../public/assets/icons/addImage.svg'
import GrantAccessIcon from '../../public/assets/icons/accessIcon.svg'

const ACTIVITY_FEED = [
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Draft'
  },
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Published'
  },
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Edited'
  },
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Draft'
  },
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Draft'
  },
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Edited'
  },
  {
    timestamp: '22 October 2021, 16:00',
    author: 'Yavnika Garg',
    role: 'Maintainer',
    action: 'Draft'
  }
]

export default function Home () {
  const classes = useStyles()

  return (
    <BasicLayout>
      <Box style={{ padding: '40px 50px' }} className={classes.manageContainer}>
        <Grid container>
          <Grid item xs={12}>
            <Box>
              <Box
                display='flex'
                justifyContent='space-between'
                className={classes.headerFlex}
              >
                <Box display='flex'>
                  <span className={classes.headerIcon}>
                    <LeftArrowIcon />
                  </span>
                  <Box display='flex' flexDirection='column'>
                    <Typography style={{ color: colors.ns8 }}>
                      Maintain (Page Title) page <br />
                      <Typography
                        style={{ color: colors.ns6, fontSize: '0.875rem' }}
                      >
                        Page description here mentioning what exactly the jist
                        of the page is
                      </Typography>
                    </Typography>
                  </Box>
                </Box>
                <Button className={classes.headerButton} variant='outlined'>
                  Delete Page
                </Button>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Grid container spacing={3}>
              <Grid item xs={7}>
                <Box display='flex' flexDirection='column'>
                  <Box className={classes.gridItemContainer}>
                    <Typography className={classes.gridItemHeading}>
                      Activity Feed
                    </Typography>
                    <Box className={classes.gridItemContent}>
                      <Grid container spacing={1}>
                        {ACTIVITY_FEED.map(activity => {
                          return (
                            <>
                              <Grid item xs={5}>
                                <Typography style={{ color: colors.ns7 }}>
                                  {activity.timestamp}
                                </Typography>
                              </Grid>
                              <Grid item xs={5}>
                                <Typography style={{ color: colors.ns6 }}>
                                  {activity.author}, {activity.role}
                                </Typography>
                              </Grid>
                              {activity.action === 'Draft' && (
                                <Grid item xs={2}>
                                  <Typography
                                    style={{
                                      background: 'rgb(255, 199, 0, 0.25)',
                                      color: colors.yellowDraftColor
                                    }}
                                    className={classes.statusInfo}
                                  >
                                    {activity.action}
                                  </Typography>
                                </Grid>
                              )}
                              {activity.action === 'Published' && (
                                <Grid item xs={2}>
                                  <Typography
                                    style={{
                                      background: '#5FFB2940',
                                      color: colors.greenCompletedColor
                                    }}
                                    className={classes.statusInfo}
                                  >
                                    {activity.action}
                                  </Typography>
                                </Grid>
                              )}
                              {activity.action === 'Edited' && (
                                <Grid item xs={2}>
                                  <Typography
                                    style={{
                                      background: '#BA2B1840',
                                      color: colors.logout
                                    }}
                                    className={classes.statusInfo}
                                  >
                                    {activity.action}
                                  </Typography>
                                </Grid>
                              )}
                            </>
                          )
                        })}
                      </Grid>
                    </Box>
                  </Box>
                  <Box
                    display='flex'
                    flexDirection='column'
                    className={classes.gridItemContainer}
                  >
                    <Typography className={classes.gridItemHeading}>
                      Page SEO
                    </Typography>
                    <Box
                      display='flex'
                      flexDirection='column'
                      className={classes.gridItemContent}
                    >
                      <Box className={classes.inputFieldContainer}>
                        <Typography className={classes.inputFieldTitle}>
                          Add meta tags here:
                        </Typography>
                        <TextField
                          fullWidth
                          id='outlined-basic'
                          variant='outlined'
                          size='small'
                          className={classes.inputField}
                        />
                      </Box>
                      <Box className={classes.inputFieldContainer}>
                        <Typography className={classes.inputFieldTitle}>
                          Add meta description here:
                        </Typography>
                        <TextField
                          fullWidth
                          id='outlined-basic'
                          variant='outlined'
                          size='small'
                          className={classes.inputField}
                        />
                      </Box>
                    </Box>
                  </Box>
                  <Box className={classes.gridItemContainer}>
                    <Typography className={classes.gridItemHeading}>
                      Page Analytics
                    </Typography>
                    <Box
                      className={classes.gridItemContent}
                      display='flex'
                      justifyContent='space-between'
                    >
                      <Box display='flex' flexDirection='column'>
                        <Typography className={classes.analyticsTitle}>
                          48%
                        </Typography>
                        <Typography className={classes.analyticsContent}>
                          mobile users
                        </Typography>
                      </Box>
                      <Box display='flex' flexDirection='column'>
                        <Typography className={classes.analyticsTitle}>
                          48%
                        </Typography>
                        <Typography className={classes.analyticsContent}>
                          mobile users
                        </Typography>
                      </Box>
                      <Box display='flex' flexDirection='column'>
                        <Typography className={classes.analyticsTitle}>
                          48%
                        </Typography>
                        <Typography className={classes.analyticsContent}>
                          mobile users
                        </Typography>
                      </Box>
                      <Box display='flex' flexDirection='column'>
                        <Typography className={classes.analyticsTitle}>
                          48%
                        </Typography>
                        <Typography className={classes.analyticsContent}>
                          mobile users
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={5} className={classes.gridItem}>
                <Box display='flex' flexDirection='column'>
                  <Box className={classes.gridItemContainer}>
                    <Box
                      display='flex'
                      justifyContent='space-between'
                      alignItems='center'
                    >
                      <Typography className={classes.gridItemHeading}>
                        File Manager
                      </Typography>
                      <Box display='flex'>
                        <AddImageIcon />
                        <Typography
                          style={{ color: '#2B86E7', marginLeft: '5px' }}
                        >
                          Add asset
                        </Typography>
                      </Box>
                    </Box>
                    <Box className={classes.gridItemContent}>
                      <Grid container spacing={1}>
                        <Grid item xs={5}>
                          <Typography
                            style={{ color: colors.ns7, fontWeight: '500' }}
                          >
                            File name
                          </Typography>
                        </Grid>
                        <Grid item xs={5}>
                          <Typography
                            style={{ color: colors.ns7, fontWeight: '500' }}
                          >
                            Size
                          </Typography>
                        </Grid>
                        <Grid item xs={2}></Grid>
                        {ACTIVITY_FEED.map(activity => {
                          return (
                            <>
                              <Grid item xs={5}>
                                <Typography style={{ color: colors.ns7 }}>
                                  {activity.timestamp}
                                </Typography>
                              </Grid>
                              <Grid item xs={5}>
                                <Typography style={{ color: colors.ns6 }}>
                                  {activity.author}
                                </Typography>
                              </Grid>
                              <Grid item xs={2}>
                                <DeleteIcon />
                              </Grid>
                            </>
                          )
                        })}
                      </Grid>
                    </Box>
                  </Box>
                  <Box className={classes.gridItemContainer}>
                    <Box
                      display='flex'
                      justifyContent='space-between'
                      alignItems='center'
                    >
                      <Typography className={classes.gridItemHeading}>
                        Page Access
                      </Typography>
                      <Box display='flex'>
                        <GrantAccessIcon />
                        <Typography
                          style={{ color: '#2B86E7', marginLeft: '5px' }}
                        >
                          Grant access
                        </Typography>
                      </Box>
                    </Box>
                    <Box className={classes.gridItemContent}>
                      <Grid container spacing={1}>
                        <Grid item xs={5}>
                          <Typography
                            style={{ color: colors.ns7, fontWeight: '500' }}
                          >
                            Permission Holder
                          </Typography>
                        </Grid>
                        <Grid item xs={5}>
                          <Typography
                            style={{ color: colors.ns7, fontWeight: '500' }}
                          >
                            Last Edited
                          </Typography>
                        </Grid>
                        <Grid item xs={2}></Grid>
                        {ACTIVITY_FEED.map(activity => {
                          return (
                            <>
                              <Grid item xs={5}>
                                <Typography style={{ color: colors.ns7 }}>
                                  {activity.author}, {activity.role}
                                </Typography>
                              </Grid>
                              <Grid item xs={5}>
                                <Typography style={{ color: colors.ns6 }}>
                                  {activity.timestamp}
                                </Typography>
                              </Grid>
                              <Grid item xs={2}>
                                <DeleteIcon />
                              </Grid>
                            </>
                          )
                        })}
                      </Grid>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </BasicLayout>
  )
}
