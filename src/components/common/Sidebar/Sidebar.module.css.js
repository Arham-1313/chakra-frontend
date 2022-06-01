import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const sideStyles = makeStyles({
  listItem: {
    color: colors.ns7,
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    marginLeft: '3.75rem',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans',
    },
  },
  sideList: {
    position: 'relative',
    display: 'inline-block',
    paddingTop: '0.938rem',
    overflowY: 'hidden',
    margin: 0,
    width: '100%',
    height: '100%',
    boxShadow: '0 0.25rem 1.5rem rgba(26, 26, 26, 0.04)',
    '&:hover': {
      overflowY: 'auto',
    },
  },
  listItemActive: {
    color: colors.ns8,
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    marginLeft: '3.75rem',
  },
  listActive: {
    background: colors.ns1,
    height: '3rem',
  },
  listItems: {
    height: '3rem',
  },
  horizontalLine: {
    color: colors.ns6,
    marginLeft: '0.688rem',
    marginRight: '0.688rem',
    opacity: 0.7,
  },
})

export default sideStyles
