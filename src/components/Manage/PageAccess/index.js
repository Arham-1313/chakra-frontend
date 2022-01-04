import React from "react"
import { Box, Grid, Typography } from "@material-ui/core"
import { colors } from "../../../../styles/colors.module.css"
import useStyles from "../../../../pages/manage/index.module.css"
import GrantAccessIcon from "../../../../public/assets/icons/accessIcon.svg"
import DeleteIcon from "../../../../public/assets/icons/delete.svg"
import { getModifiedDate } from "../../../utils/format_date"
import { useSelector } from "react-redux"

const maintainer_FEED = [
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Draft",
  },
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Published",
  },
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Edited",
  },
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Draft",
  },
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Draft",
  },
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Edited",
  },
  {
    timestamp: "22 October 2021, 16:00",
    author: "Yavnika Garg",
    role: "Maintainer",
    action: "Draft",
  },
]
const PageAccess = () => {
  const classes = useStyles()
  const maintainers = useSelector((state) => state.manage.maintainers)
  return (
    <Box className={classes.gridItemContainer}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography className={classes.gridItemHeading}>Page Access</Typography>
      </Box>
      <Box className={classes.gridItemContent}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Typography style={{ color: colors.ns7, fontWeight: "500" }}>
              Permission Holder
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography style={{ color: colors.ns7, fontWeight: "500" }}>
              Last Edited
            </Typography>
          </Grid>
          {maintainers.map((maintainer) => {
            return (
              <>
                <Grid item xs={6}>
                  <Typography style={{ color: colors.ns7 }}>
                    {maintainer.user_name}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography style={{ color: colors.ns6 }}>
                    {getModifiedDate(maintainer.last_log)}
                  </Typography>
                </Grid>
              </>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}
export default PageAccess
