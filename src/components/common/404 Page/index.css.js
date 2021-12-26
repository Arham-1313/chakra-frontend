import makeStyles from "@mui/styles/makeStyles";

const useStyles = makeStyles({
  container404: {
    height: "95%",
    paddingTop: "5%",
    paddingLeft: "10%",
    paddingRight: "25%",
    background: "#F4F6F9",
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
    color: "#677993",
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
    borderWidth: "0.125rem",
    borderColor: "#324766",
    width: "15%",
    fontFamily: '"Work Sans", sans-serif',
    fontSize: "1.125rem",
    color: "#324766",
  },
});
export default useStyles;
