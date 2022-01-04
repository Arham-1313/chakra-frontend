import React from "react";
import { Box, TextField, Typography } from "@material-ui/core";
import { colors } from "../../../../styles/colors.module.css";
import useStyles from "../../../../pages/manage/index.module.css";

const PageSEO = () => {
  const classes = useStyles();
  return (
    <Box
      display="flex"
      flexDirection="column"
      className={classes.gridItemContainer}
    >
      <Typography className={classes.gridItemHeading}>Page SEO</Typography>
      <Box
        display="flex"
        flexDirection="column"
        className={classes.gridItemContent}
      >
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add meta tags here:
          </Typography>
          <TextField
            fullWidth
            id="outlined-basic"
            variant="outlined"
            size="small"
            className={classes.inputField}
          />
        </Box>
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add meta description here:
          </Typography>
          <TextField
            fullWidth
            id="outlined-basic"
            variant="outlined"
            size="small"
            className={classes.inputField}
          />
        </Box>
      </Box>
    </Box>
  );
};
export default PageSEO;
