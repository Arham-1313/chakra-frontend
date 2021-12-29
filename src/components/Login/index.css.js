import { makeStyles } from '@material-ui/core/styles';
import { colors } from '../../../styles/colors.module.css';
import { fonts } from '../../../styles/fonts.module.css';

const useStyles = makeStyles({
    loginBackgroundSvg: {
        position: "absolute",
        left: "10.99%",
        right: "11.37%",
        top: "4.3%",
        bottom: "23.97%",
    },
    loginContainer: {
        position: "relative",
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around"
    },
    loginButton: {
        "&.MuiButtonBase-root.MuiButton-root": {
            backgroundColor: colors.ns8,
            color: colors.buttonText,
            borderRadius: 0,
            textTransform: "None",
            fontFamily: fonts.buttonFont,
            fontWeight: 400,
            fontSize: "1rem",
            marginTop: "8%"
        }
    },
    loginButtonContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    loginButtonContainerHeading: {
        "&.MuiTypography-root": {
            fontFamily: fonts.buttonFont,
            fontSize: "1.5rem",
            color: colors.ns8
        }
    }
})

export default useStyles