import React from 'react'
import clsx from 'clsx'
import ButtonBase from '@material-ui/core/ButtonBase'
import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  root: {
    font: 'inherit',
    // Sits on the line where the bare icon did.
    verticalAlign: 'baseline',
    borderRadius: '0.25rem',
    '&.Mui-focusVisible': {
      outline: `2px solid ${colors.ns9}`,
      outlineOffset: '2px'
    }
  }
})

// A button the size of the icon inside it, named by `label`, to use where a
// bare icon had an onClick: it takes Tab, Enter and Space, and shows its focus.
const IconControl = React.forwardRef(function IconControl (
  { label, className, ...props },
  ref
) {
  const classes = useStyles()
  return (
    <ButtonBase
      ref={ref}
      aria-label={label}
      className={clsx(classes.root, className)}
      {...props}
    />
  )
})

export default IconControl
