import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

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
    color: colors.ns8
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
    alignItems: 'center'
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
    color: colors.ns7
  },

  editBlock: {
    display: 'flex',
    position: 'relative',
    marginLeft: '3.313rem',
    marginRight: '4.4%',
    paddingRight: '3.875rem',
    paddingLeft: '4.125rem',
    height: '4.5rem',
    backgroundColor: colors.ns5,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden'
  },
  displayMode: {
    display: 'flex',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.438rem'
  },
  laptop: {
    width: '1.875rem',
    height: '1.5rem',
    color: colors.ns8
  },
  tab: {
    width: '1.188rem',
    height: '1.5rem',
    color: colors.ns8
  },
  phone: {
    width: '1.23rem',
    height: '1.5rem',
    color: colors.ns8
  },
  buttons: {
    display: 'flex',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.875rem'
  },
  button1: {
    position: 'relative',
    width: '11.5rem',
    height: '2.5rem',
    alignItems: 'center',
    verticalAlign: 'middle',
    border: '2px solid'+colors.ns9,
    boxSizing: 'border-box',
    borderRadius: '0.125rem',
    backgroundColor: 'transparent',
    textTransform: 'unset !important',
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  button1Text: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    color: colors.ns9,
    textTransform: 'none'
  },
  button2: {
    position: 'relative',
    width: '6.625rem',
    height: '2.5rem',
    alignItems: 'center',
    verticalAlign: 'middle',
    backgroundColor: colors.ns9,
    borderRadius: '0.125rem',
    textTransform: 'unset !important',
    '&:hover': {
      backgroundColor: colors.ns9
    }
  },
  button2Text: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    color: colors.buttonText
  },
  htmlParser: {
    display: 'flex',
    position: 'relative',
    marginLeft: '3.313rem',
    marginRight: '4.4%',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  htmlbox: {
    display: 'block',
    overflowY: 'scroll',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
    '&::-webkit-scrollbar': {
      width: '0!important',
      color: 'transparent'
    }
  },
  iframe: {
    width: '100%',
    height: '600px',
    background: colors.white,
    border: 0,
    overflow: 'hide'
  }
})

export default useStyles
