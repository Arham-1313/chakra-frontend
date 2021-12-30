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
    height: '100%',
    borderRadius: '4px',
    '&:hover': {
      backgroundColor: colors.ns7
    }
  },
  paletteIcon: {
    fill: colors.ns7,
    '&:hover': {
      fill: colors.buttonText
    }
  }
})

export default useStyles
