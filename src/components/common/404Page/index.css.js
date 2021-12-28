import makeStyles from "@mui/styles/makeStyles";
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  container404: {
    height: "100%",
    paddingTop: "5%",
    paddingLeft: "10%",
    paddingRight: "25%",
    background: colors.ns2,
    display: "flex",
    flexDirection: "column",
  },
  content: {
    fontFamily: '"Work Sans", sans-serif',
    fontSize: "2.25rem",
    fontWeight: 500,
    lineHeight: "1.5rem",
    letterSpacing: "0rem",
    textAlign: "left",
    margin: "0.5rem",
  },
  description: {
    fontFamily: '"Work Sans", sans-serif',
    fontSize: "1.125rem",
    fontWeight: 400,
    color: colors.ns7,
    margin: "0.5rem",
  },
  gobackbutton: {
    marginTop: "1rem",
    marginLeft: "0.5rem",
  },
  robotimage: {
    alignSelf: "flex-end",
  },
  button: {
    textTransform: "none",
    border :"solid",
    borderWidth: "0.125rem",
    borderColor: colors.ns8,
    width: "10rem",
    fontFamily: '"Work Sans", sans-serif',
    fontSize: "1.125rem",
    color: colors.ns8,
  },
});
export default useStyles;
