import React from 'react'
import { Box, Grid, Typography } from '@material-ui/core'
import { colors } from '../../../../styles/colors.module.css'
import useStyles from '../../../../pages/manage/index.module.css'
import { getModifiedDate } from '../../../utils/format_date'
import { useSelector } from 'react-redux'

const PageAccess = () => {
  const classes = useStyles()
  const maintainers = useSelector(state => state.manage.maintainers)
  return (
    <Box className={classes.gridItemContainer}>
      <Box display='flex' justifyContent='space-between' alignItems='center'>
        <Typography className={classes.gridItemHeading}>Page Access</Typography>
      </Box>
      <Box
        className={`${classes.gridItemContent} ${classes.pageAccessContainer}`}
      >
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Typography style={{ color: colors.ns7, fontWeight: '500' }}>
              Permission Holder
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography style={{ color: colors.ns7, fontWeight: '500' }}>
              Last Edited
            </Typography>
          </Grid>
          {maintainers.map(maintainer => {
            return (
              <React.Fragment key={maintainer.user_pk}>
                <Grid item xs={6}>
                  <Typography style={{ color: colors.ns7 }}>
                    {maintainer.user_name}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography style={{ color: colors.ns6 }}>
                    {maintainer.last_log
                      ? getModifiedDate(maintainer.last_log)
                      : 'not edited'}
                  </Typography>
                </Grid>
              </React.Fragment>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}
export default PageAccess
