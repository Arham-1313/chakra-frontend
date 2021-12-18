import { colors } from './colors.module.css'

export const button = {
  color: colors.buttonText,
  backgroundColor: colors.buttonBackground,
  border: 'none',
  borderRadius: '2px',
  textAlign: 'center',
  paddingLeft: '20px',
  paddingRight: '20px',
  paddingTop: '8px',
  paddingBottom: '8px',
  '&:hover': {
    backgroundColor: colors.buttonBackground,

    color: colors.buttonText
  }
}
