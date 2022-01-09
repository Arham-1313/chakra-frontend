import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  view: {
    background: colors.screensBgColor,
    height: 'auto',
    minHeight: '100%'
  },
  titleBlock: {
    display: 'flex',
    position: 'relative',
    paddingLeft: '3.313rem',
    paddingRight: '4.438rem',
    height: '4.5rem',
    color: colors.ns8,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden'
  },
  arrowBack: {
    position: 'relative',
    left: '1.563rem',
    height: '1rem',
    width: '1rem',
    color: colors.ns8,
    cursor: 'pointer'
  },
  titleLeft: {
    display: 'flex',
    position: 'relative',
    alignItems: 'center'
  },
  space1: {
    width: '2.313rem'
  },
  titleGroup: {
    display: 'flex',
    position: 'relative',
    height: '1.5rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.813rem'
  },
  specialNode: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '0.875rem',
    lineHeight: '1rem',
    color: colors.ns9,
    textTransform: 'uppercase'
  },
  parentNode: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '0.875rem',
    lineHeight: '1rem',
    color: colors.ns9,
    textTransform: 'uppercase',
    letterSpacing: '0.02rem'
  },
  pageTitle: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: '300',
    fontSize: '0.875rem',
    lineHeight: '1rem',
    color: colors.ns9,
    textTransform: 'uppercase',
    letterSpacing: '0.02rem'
  },
  arrowFront: {
    position: 'relative',
    height: '0.938rem',
    width: '1.563rem',
    color: colors.ns7
  },
  titleRight: {
    display: 'flex',
    position: 'relative',
    alignItems: 'center',
    flexDirection: 'row'
  },
  space2: {
    width: '0.625rem'
  },
  pageLink: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '0.875rem',
    lineHeight: '1rem',
    letterSpacing: '0.02rem',
    color: colors.ns7,
    cursor: 'pointer'
  }
})

export default useStyles
