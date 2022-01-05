import React from 'react'
import { Box, Grid, Typography } from '@material-ui/core'
import { colors } from '../../../../styles/colors.module.css'
import useStyles from '../../../../pages/manage/index.module.css'
import { useSelector } from 'react-redux'
import { getModifiedDate } from '../../../utils/format_date'

const ActivityFeed = () => {
  const classes = useStyles()
  const activities = useSelector(state => state.manage.activities)
  return (
    <Box className={classes.gridItemContainer}>
      <Typography className={classes.gridItemHeading}>Activity Feed</Typography>
      <Box className={classes.gridItemContent}>
        <Grid container spacing={1}>
          {activities.map(activity => {
            return (
              <React.Fragment key={activity.id}>
                <Grid item xs={5}>
                  <Typography style={{ color: colors.ns7 }}>
                    {getModifiedDate(activity.time)}
                  </Typography>
                </Grid>
                <Grid item xs={5}>
                  <Typography style={{ color: colors.ns6 }}>
                    {activity.user.username}
                  </Typography>
                </Grid>
                {activity.action === 'Modified' && (
                  <Grid item xs={2}>
                    <Typography
                      style={{
                        background: 'rgb(255, 199, 0, 0.25)',
                        color: colors.yellowDraftColor,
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
                        color: colors.greenCompletedColor,
                      }}
                      className={classes.statusInfo}
                    >
                      {activity.action}
                    </Typography>
                  </Grid>
                )}
              </React.Fragment>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}
export default ActivityFeed
