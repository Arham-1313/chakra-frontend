import React from "react";
import { Box, Grid, Typography } from "@material-ui/core";
import { colors } from "../../../../styles/colors.module.css";
import DeleteIcon from "../../../../public/assets/icons/delete.svg";
import AddImageIcon from "../../../../public/assets/icons/addImage.svg";
import useStyles from "../../../../pages/manage/index.module.css";

const ACTIVITY_FEED = [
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
  ];
  
const FileManager = () => {
  const classes = useStyles();
  return (
    <Box display="flex" flexDirection="column">
      <Box className={classes.gridItemContainer}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography className={classes.gridItemHeading}>
            File Manager
          </Typography>
          <Box display="flex">
            <AddImageIcon />
            <Typography style={{ color: "#2B86E7", marginLeft: "5px" }}>
              Add asset
            </Typography>
          </Box>
        </Box>
        <Box className={classes.gridItemContent}>
          <Grid container spacing={1}>
            <Grid item xs={5}>
              <Typography style={{ color: colors.ns7, fontWeight: "500" }}>
                File name
              </Typography>
            </Grid>
            <Grid item xs={5}>
              <Typography style={{ color: colors.ns7, fontWeight: "500" }}>
                Size
              </Typography>
            </Grid>
            <Grid item xs={2}></Grid>
            {ACTIVITY_FEED.map((activity) => {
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
              );
            })}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};
export default FileManager;
