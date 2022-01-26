import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../../styles/colors.module.css'

const useStyles = makeStyles({
  componentPalette: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.ns5,
    height: '60px',
    borderRadius: '8px',
    width: 'max-content'
  },
  paletteButton: {
    width: '4rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60px',
    borderRadius: '4px',
    '&:hover': {
      height: '60px',
      width: '4rem',
      backgroundColor: colors.ns7,
      '& svg': {
        fill: colors.buttonText
      }
    },
    '&.MuiIconButton-root': {
      padding: '0px'
    }
  },
  paletteDisplayNone: {
    display: 'none'
  },
  palettedDisabled: {
    backgroundColor: `${colors.ns4} !important`
  },
  paletteButtonOpen: {
    width: '4rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60px',
    borderRadius: '0px',
    backgroundColor: colors.ns7,
    '&:hover': {
      height: '60px',
      width: '4rem',
      backgroundColor: colors.ns7
    }
  },
  paletteIconOpen: {
    fill: colors.buttonText
  },
  paletteIcon: {
    fill: colors.ns7,
    transform: 'scale(0.8)',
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
