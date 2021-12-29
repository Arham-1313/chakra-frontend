import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  navbar: {
    backgroundColor: colors.white,
    boxShadow: '0 0 0 0 rgba(0, 0, 0 ,0)',
    display: 'flex',
    height: '5rem',
    width: '100%',
    left: ' 0rem',
    top: '0rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '3.313rem',
    paddingRight: '4.438rem'
  },
  leftNavbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.875rem'
  },
  img: {
    width: '3rem',
    height: '3rem'
  },
  rightNavbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.625rem'
  },
  titleFont: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1.25rem',
    lineHeight: '1.5rem',
    color: colors.ns9
  },
  button: {
    position: 'relative',
    width: '11.25rem',
    height: '2.5rem',
    alignItems: 'center',
    verticalAlign: 'middle',
    backgroundColor: colors.ns9,
    borderRadius: '0.13rem',
    textTransform: 'unset !important',
    '&:hover': {
      backgroundColor: colors.ns9
    }
  },
  buttonText: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    color: colors.buttonText
  },
  avatar: {
    width: '2.5rem',
    height: '2.5rem'
  },
  menu: {
    marginLeft: '-3.188rem',
    borderRadius: ' 0.5rem',
    color: colors.white
  },
  name: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    height: '1.313rem',
    lineHeight: '1.188rem',
    color: colors.ns8,
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  role: {
    height: '1.125rem',
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '0.875rem',
    lineHeight: '1.063rem',
    color: colors.ns6,
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  divider: {
    height: '0rem',
    opacity: '0.7',
    border: '0.031rem solid',
    borderColor: colors.ns6
  },
  logout: {
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  logoutIcon: {
    width: '0.774rem',
    height: '0.837rem',
    color: colors.logout
  },
  logoutText: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.188rem',
    color: colors.logout
  }
})

export default useStyles
