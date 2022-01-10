import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../styles/colors.module.css'

const useStyles = makeStyles({
  manageContainer: {},
  headerFlex: {
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    },
    marginBottom: '40px',
    width: '100%'
  },
  headerButton: {
    color: colors.logout,
    fontFamily: 'Work Sans',
    border: `2px solid ${colors.logout}`,
    borderRadius: '2px',
    textTransform: 'capitalize',
    '&:hover': {
      border: `2px solid ${colors.logout}`
    }
  },
  headerIcon: {
    position: 'relative',
    left: '-10px',
    top: '2px',
    transform: 'scale(0.9)',
    cursor: 'pointer'
  },
  gridItemContainer: {
    padding: '20px',
    marginBottom: '20px',
    backgroundColor: colors.white,
    borderRadius: '8px',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    }
  },
  gridItemHeading: {
    color: colors.gridItemHeadingColor,
    marginBottom: '10px'
  },
  activityContainer: {
    height: '15rem',
    overflowY: 'scroll',
    overflowX: 'hidden'
  },
  filemanagerContainer: {
    height: '20rem',
    overflowY: 'scroll',
    overflowX: 'hidden'
  },
  pageAccessContainer: {
    height: '12rem',
    overflowY: 'scroll',
    overflowX: 'hidden'
  },
  gridItem: {
    marginBottom: '10px'
  },
  inputFieldContainer: {
    '& .MuiInputBase-input': {
      padding: '5px',
      fontSize: '0.875rem'
    },
    '&:hover': {
      border: '0px'
    }
  },
  inputFieldTitle: {
    color: colors.ns7,
    fontSize: '0.875rem'
  },
  inputField: {
    marginBottom: '10px',
    background: 'rgba(163, 194, 255, 0.08)',
    border: '1px solid rgba(122, 156, 224, 0.2)',
    borderRadius: '4px'
  },
  statusInfo: {
    textAlign: 'center',
    fontSize: '0.8rem',
    borderRadius: '4px',
    padding: '1px 5px',
    width: '80px'
  },
  analyticsTitle: {
    fontSize: '3rem',
    color: colors.ns6,
    textAlign: 'center'
  },
  analyticsContent: {
    fontSize: '0.875rem',
    color: colors.ns9,
    textAlign: 'center'
  }
})

export default useStyles
