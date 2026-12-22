import { styled } from '@material-ui/core/styles'
import { Typography } from '@material-ui/core'
import { colors } from './colors.module.css'

export const StyledTypographyLight = styled(Typography)(() => ({
  fontFamily: 'Work Sans , sans-serif',
  fontWeight: '400',
  color: colors.ns7,
  display: 'inline-block'
}))

export const StyledTypographyIndigo = styled(Typography)(() => ({
  fontFamily: 'Work Sans , sans-serif',
  fontWeight: '400',
  color: colors.ns8,
  display: 'inline-block'
}))

export const StyledTypographyDark = styled(Typography)(() => ({
  fontFamily: 'Work Sans , sans-serif',
  fontWeight: '500',
  color: colors.ns9,
  display: 'inline-block',
  overflow: 'hidden',
}))

export const StyledTypographyPewterBlue = styled(Typography)(() => ({
  fontFamily: 'Work Sans , sans-serif',
  fontWeight: '500',
  color: colors.ns6,
  display: 'inline-block'
}))

// The element a styled Typography above renders as, e.g. {...renderAs('span')}.
// styled() keeps `component` for itself and drops Typography's own classes.
export const renderAs = element => ({ variantMapping: { body1: element } })
