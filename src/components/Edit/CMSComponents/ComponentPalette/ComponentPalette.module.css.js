import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../../styles/colors.module.css'

const useStyles = makeStyles({
  componentPalette: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: colors.ns5,
    width: '60rem',
    height: '60px',
    borderRadius: '8px'
  },
  paletteButton: {
    width: '5rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60px',
    borderRadius: '4px',
    '&:hover': {
      height: '60px',
      width: '5rem',
      backgroundColor: colors.ns7
    }
  },
  paletteButtonOpen: {
    width: '5rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60px',
    borderRadius: '0px',
    backgroundColor: colors.ns7,
    '&:hover': {
      height: '60px',
      width: '5rem',
      backgroundColor: colors.ns7
    }
  },
  paletteIconOpen: {
    fill: colors.buttonText
  },
  paletteIcon: {
    fill: colors.ns7,
    '&:hover': {
      fill: colors.buttonText
    }
  },
  menuItem: {
    backgroundColor: colors.ns7,
    color: colors.buttonText,
    '&:hover': {
      color: colors.ns7,
      backgroundColor: colors.ns5
    }
  }
})

export default useStyles
