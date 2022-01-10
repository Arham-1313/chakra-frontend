import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

const useStyles = makeStyles({
  view: {
    background: colors.screensBgColor,
    height: 'auto',
    minHeight: '100%'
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
    display: 'flex',
    overflowY: 'hidden',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
    // '&::-webkit-scrollbar': {
    //   width: '0!important',
    //   color: 'transparent'
    // },
    alignItems: 'center',
    justifyContent: 'center'
  },
  iframe: {
    height: '700px',
    background: colors.white,
    border: 0,
    overflowY: 'hide'
  }
})

export default useStyles
