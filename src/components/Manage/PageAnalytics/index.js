import React from "react";
import { Box, Grid, Typography } from "@material-ui/core";
import { colors } from "../../../../styles/colors.module.css";
import useStyles from "../../../../pages/manage/index.module.css";

const PageAnalytics = () => {
  const classes = useStyles();
  return (
    <Box className={classes.gridItemContainer}>
      <Typography className={classes.gridItemHeading}>
        Page Analytics
      </Typography>
      <Box
        className={classes.gridItemContent}
        display="flex"
        justifyContent="space-between"
      >
        <Box display="flex" flexDirection="column">
          <Typography className={classes.analyticsTitle}>48%</Typography>
          <Typography className={classes.analyticsContent}>
            mobile users
          </Typography>
        </Box>
        <Box display="flex" flexDirection="column">
          <Typography className={classes.analyticsTitle}>48%</Typography>
          <Typography className={classes.analyticsContent}>
            mobile users
          </Typography>
        </Box>
        <Box display="flex" flexDirection="column">
          <Typography className={classes.analyticsTitle}>48%</Typography>
          <Typography className={classes.analyticsContent}>
            mobile users
          </Typography>
        </Box>
        <Box display="flex" flexDirection="column">
          <Typography className={classes.analyticsTitle}>48%</Typography>
          <Typography className={classes.analyticsContent}>
            mobile users
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
export default PageAnalytics;
