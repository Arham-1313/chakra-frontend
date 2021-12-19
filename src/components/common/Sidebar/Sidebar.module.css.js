import makeStyles from '@mui/styles/makeStyles'
import { colors } from '../../../../styles/colors.module.css'

const sideStyles = makeStyles({
    listItem: {
        color: colors.img,
        fontFamily: 'Work Sans',
        fontStyle: 'normal',
        fontWeight: 'normal',
        fontSize: '1rem',
        lineHeight: '1.5rem',
        marginLeft: '3.75rem'
    },
    sideList: {
        position: 'absolute',
        display: 'inline-block',
        margin: 0,
        width: '24.188rem',
        height: '45.75rem',
        boxShadow: '0 0.25rem 1.5rem rgba(26, 26, 26, 0.04)'
    },
    listItemActive: {
        color: colors.listItemActive,
        fontFamily: 'Work Sans',
        fontStyle: 'normal',
        fontWeight: 'normal',
        fontSize: '1rem',
        lineHeight: '1.5rem',
        marginLeft: '3.75rem'
    },
    listActive: {
        background: colors.listActive,
        height: '3rem'
    },
    listItems: {
        height: '3rem',
    },
    horizontalLine: {
        color: colors.horizontalLine,
        marginLeft: '0.688rem',
        marginRight: '0.688rem',
        opacity: 0.7,
    },
    listItemsFirst: {
        height: '3rem',
        marginTop: '0.938rem',
    }
})

export default sideStyles
