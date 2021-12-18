import makeStyles from '@mui/styles/makeStyles';
import { colors } from '../../../../styles/colors.module.css'

export const typography = {
    fontWeight: 400,
    fontFamily: 'Lato',
    fontSize: 16,
    marginLeft: "1rem"
}
export const footer_img = {
    ...typography,
    color: colors.img,
}

const useStyles = makeStyles({
    footer_container: {
        background: colors.footer,
        fontFamily: 'Lato',
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: 400,
        height: "4rem",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "absolute",
        bottom: 0
    },
    footer_item: {
        display: "flex",
        alignItems: "center",
    },
    footer_item_item: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginLeft: "5rem",
    },

});

export default useStyles;
