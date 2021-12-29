import * as React from 'react'
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControl,
  TextareaAutosize
} from '@mui/material'
import ContainerIcon, { containers } from '../containers'
import { header } from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'

export function TextEditField (props) {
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
        {props.fieldName}:
      </Typography>
      <TextareaAutosize
        variant='outlined'
        size={props.size}
        multiline
        name={props.name}
        rows={props.rows}
        onChange={props.onChange}
        value={props.value}
      />
    </FormControl>
  )
}

export function DropdownField (props) {
  return (
    <TextField
      id='outlined-select-currency'
      select
      name={props.name}
      label={props.label}
      value={props.value}
      onChange={props.onChange}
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
        <DropdownField
          onChange={props.onChange}
          menu={props.menu}
          label={props.label}
          name={props.name}
          value={props.value}
        />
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

export function LinkEditField (props) {
  return (
    <span>
      <TextEditField
        fieldName='Link Text'
        size='small'
        rows={1}
        name='innerText'
        value={props.innerText}
        onChange={props.onChange}
      />
      <TextEditField
        fieldName='Link'
        size='small'
        rows={1}
        name='link'
        value={props.link}
        onChange={props.onChange}
      />
    </span>
  )
}
