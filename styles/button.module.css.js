import { Button, Box } from '@material-ui/core'
import { styled } from '@material-ui/core/styles'
import { colors } from './colors.module.css'
import CircularProgress from '@material-ui/core/CircularProgress'
import { withStyles } from '@material-ui/styles'

const styles = {
  root: {
    marginLeft: '0.5rem'
  }
}
const SpinnerAdornment = withStyles(styles)(({ classes, color }) => (
  <CircularProgress className={classes.root} color={color} size={20} />
))

const CustomButton = props => {
  const { children, loading, variant, ...rest } = props
  console.log(variant)
  return (
    <Button {...rest} variant={variant}>
      {children}
      {loading && (
        <SpinnerAdornment
          color={variant == 'outlined' ? colors.ns9 : colors.buttonText}
          {...rest}
        />
      )}
    </Button>
  )
}

export const StyledButton = styled(CustomButton)(({ theme }) => ({
  ...theme.typography.body2,
  borderRadius: '2px',
  textAlign: 'center',
  margin: '4px',
  paddingLeft: '20px',
  paddingRight: '20px',
  paddingTop: '8px',
  fontSize: '0.9rem',
  paddingBottom: '8px',
  fontFamily: 'Work Sans , sans-serif',
  textTransform: 'capitalize',
  '&.MuiButton-outlined': {
    paddingTop: '6px',
    paddingBottom: '6px',
    color: colors.ns9,
    border: '2px solid',
    borderColor: colors.ns9,
    '&:hover': {
      paddingTop: '6px',
      paddingBottom: '6px',
      color: colors.ns9,
      border: '2px solid',
      borderColor: colors.ns9
    }
  },
  '&.MuiButton-contained': {
    color: colors.buttonText,
    backgroundColor: colors.ns9,
    '&:hover': {
      backgroundColor: colors.ns9,
      color: colors.buttonText
    }
  }
}))

export const StyledButtonGroup = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'flex-end'
}))
