import { makeStyles } from '@mui/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  navbar: {
    backgroundColor: colors.navbar,
    boxShadow: '0rem 0.25rem 1.5rem rgba(26, 26, 26, 0.04)',
    display: 'flex',
    position: 'relative',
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
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.875rem'
  },
  img: {
    position: 'relative',
    width: '3rem',
    height: '3rem'
  },
  rightNavbar: {
    display: 'flex',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.625rem'
  },
  title: {
    position: 'relative'
  },
  titleFont: {
    fontFamily: 'Lato',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1.25rem',
    lineHeight: '1.5rem',
    color: colors.navbarTitleFont
  },
  button: {
    position: 'relative',
    width: '11.25rem',
    height: '2.5rem',
    alignItems: 'center',
    verticalAlign: 'middle',
    backgroundColor: colors.buttonBackground,
    borderRadius: '0.13rem',
    textTransform: 'unset !important',
    '&:hover': {
      backgroundColor: colors.buttonBackground
    }
  },
  buttonText: {
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    color: colors.navbarButtonText
  },
  avatar: {
    position: 'relative',
    width: '2.5rem',
    height: '2.5rem'
  },
  menu: {
    marginLeft: '-3.188rem',
    position: 'absolute',
    top: '1.25rem',
    borderRadius: ' 0.5rem'
  },
  name: {
    position: 'absolute',
    left: '1.813rem',
    top: '1.375rem',
    fontFamily: 'Lato',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    height: '1.313rem',
    lineHeight: '1.188rem',
    color: colors.name,
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  role: {
    position: 'absolute',
    left: '1.875rem',
    top: '3.063rem',
    height: '1.125rem',
    fontFamily: 'Lato',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '0.875rem',
    lineHeight: '1.063rem',
    color: colors.role,
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  divider: {
    position: 'absolute',
    left: '3.46%',
    right: '3.11%',
    top: '4.75rem',
    height: '0rem',
    opacity: '0.7',
    border: '0.031rem solid',
    borderColor: colors.divider
  },
  logout: {
    top: '5.332rem',
    '&:hover': {
      backgroundColor: 'transparent'
    }
  },
  logoutIcon: {
    position: 'absolute',
    left: '2.649rem',
    width: '0.774rem',
    height: '0.837rem',
    color: colors.logout
  },
  logoutText: {
    position: 'absolute',
    left: '3.736rem',
    width: '0.774rem',
    fontFamily: 'Lato',
    fontStyle: 'normal',
    fontWeight: 'normal',
    fontSize: '1rem',
    lineHeight: '1.188rem',
    color: colors.logout
  }
})

export default useStyles
