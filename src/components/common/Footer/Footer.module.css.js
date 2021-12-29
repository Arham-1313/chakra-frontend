// import makeStyles from '@mui/styles/makeStyles'
import { makeStyles } from '@material-ui/core/styles';

import { colors } from '../../../../styles/colors.module.css'

export const typography = {
  fontWeight: 400,
  fontFamily: 'Lato',
  fontSize: 16,
  marginLeft: '1rem'
}
export const footerImg = {
  ...typography,
  color: colors.ns7
}

const useStyles = makeStyles({
  footerContainer: {
    background: colors.ns5,
    fontFamily: 'Lato',
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: 400,
    height: '4rem',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'fixed',
    bottom: 0
  },
  footerItem: {
    display: 'flex',
    alignItems: 'center'
  },
  footerItemItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: '5rem'
  },
  typography: {
    '&.MuiTypography-root': {
      fontWeight: 400,
      fontFamily: 'Lato',
      fontSize: 18,
      marginLeft: '1rem'
    }
  },
  footerImg: {
    '&.MuiTypography-root': {
      ...footerImg
    }
  }
})

export default useStyles
