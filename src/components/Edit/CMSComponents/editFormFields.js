import * as React from 'react'
import {
  Box,
  Divider,
  Typography,
  TextField,
  Button,
  MenuItem,
  FormControl,
  FormGroup
} from '@mui/material'
import ContainerIcon, { containers } from '../containers'
import useStyles, { header } from './CMSComponent.module.css'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { colors } from '../../../../styles/colors.module.css'

import { useEffect, useState } from 'react'

export function TextEditField ({
  defaultValue,
  fieldName,
  size,
  rows,
  onChange
}) {
  const [initialValue, setInitialValue] = useState('')
  useEffect(() => {
    setInitialValue(defaultValue)
  }, [defaultValue])
  return (
    <FormControl
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'left',
        alignItems: 'flex-start',
        width: '400px',
        margin: '10px'
      }}
    >
      <Typography
        sx={typographyLight}
        style={{ marginRight: '23px', fontSize: '18px', fontWeight: '400' }}
      >
        {fieldName}:
      </Typography>
      <TextField
        variant='outlined'
        size={size}
        multiline
        rows={rows}
        onChange={onChange}
        defaultValue={initialValue}
      />
    </FormControl>
  )
}

export function DropdownField (props) {
  const [option, setOption] = React.useState()
  const handleChange = event => {
    setOption(event.target.value)
  }
  return (
    <TextField
      id='outlined-select-currency'
      select
      label={props.label}
      value={option}
      onChange={handleChange}
      fullWidth
      size={props.size ? props.size : 'normal'}
      className={props.className}
    >
      {props.menu.map(option => (
        <MenuItem key={option.key} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  )
}

// Pass the onChange functions through props to reuse these components everytime
export function DropdownWithCaptionField (props) {
  return (
    <FormControl
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'left',
        alignItems: 'flex-start',
        margin: '10px'
      }}
    >
      <Typography
        sx={typographyLight}
        style={{ marginRight: '23px', fontSize: '18px', fontWeight: '400' }}
      >
        {' '}
        {props.fieldName}:
      </Typography>
      <div>
        <DropdownField menu={props.menu} label={'Component'}></DropdownField>
      </div>
    </FormControl>
  )
}

export function ContainerInfoHeader (props) {
  return (
    <Box component='span' sx={header}>
      <span>
        <Typography variant='subtitle1' sx={typographyLight}>
          Section Type:
        </Typography>
        <Typography sx={typographyDark}>
          {containers[props.containerType]}
        </Typography>
      </span>
      <ContainerIcon container={props.containerType} />
    </Box>
  )
}
