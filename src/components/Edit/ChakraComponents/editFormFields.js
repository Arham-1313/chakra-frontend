import * as React from 'react'
import {
  Box,
  TextField,
  MenuItem,
  FormControl,
  TextareaAutosize,
  FormControlLabel,
  Checkbox,
} from '@material-ui/core'
import ContainerIcon, { containers } from '../containers'
import useStyles from './ChakraComponent.module.css'
import {
  StyledTypographyLight,
  StyledTypographyDark,
} from '../../../../styles/typography.module.css'
import { getImages } from './utils'
import clsx from 'clsx'

export function TextEditField(props) {
  const classes = useStyles()
  return (
    <FormControl className={classes.textEditFormControl}>
      <StyledTypographyLight
        style={{ marginRight: '23px', fontSize: '1.125rem', fontWeight: '400' }}
      >
        {props.fieldName}:
      </StyledTypographyLight>
      <TextareaAutosize
        variant='outlined'
        size={props.size}
        maxRows={7}
        multiline
        name={props.name}
        rows={props.rows}
        onChange={props.onChange}
        value={props.value}
        maxLength={props.maxLength ? props.maxLength : 10000}
      />
    </FormControl>
  )
}

export function DropdownField(props) {
  const classes = useStyles()

  return (
    <TextField
      id='outlined-basic'
      select
      variant='outlined'
      name={props.name}
      label={props.label}
      value={props.value}
      onChange={props.onChange}
      fullWidth
      size={props.size ? props.size : 'normal'}
      className={clsx(props.className, classes.dropDownField)}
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
export function DropdownWithCaptionField(props) {
  const styles = useStyles()

  return (
    <FormControl className={styles.dropdownWithCaptionFormControl}>
      <StyledTypographyLight
        style={{ marginRight: '23px', fontSize: '1.125rem', fontWeight: '400' }}
      >
        {' '}
        {props.fieldName}:
      </StyledTypographyLight>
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

export function ContainerInfoHeader(props) {
  const classes = useStyles()
  return (
    <Box component='span' className={classes.containerInfoHeader}>
      <span style={{ display: 'flex', alignItems: 'center' }}>
        <StyledTypographyLight variant='subtitle1'>
          Section Type:
        </StyledTypographyLight>
        <StyledTypographyDark>
          {containers[props.containerType]}
        </StyledTypographyDark>
      </span>
      <ContainerIcon container={props.containerType} />
    </Box>
  )
}

export function LinkEditField(props) {
  return (
    <span>
      <TextEditField
        fieldName={
          props.linkTitle ? props.linkTitle.concat(' Text') : 'Link Text'
        }
        size='small'
        rows={1}
        name='innerText'
        value={props.innerText}
        onChange={props.onChange}
        maxLength={props.maxLength}
      />
      <TextEditField
        fieldName={props.linkTitle ? props.linkTitle : 'Link'}
        size='small'
        rows={1}
        name='link'
        value={props.link}
        onChange={props.onChange}
      />
    </span>
  )
}

export function FormHeader(props) {
  return (
    <div>
      <StyledTypographyDark variant='subtitle1' style={{ display: 'block' }}>
        {props.title}:
      </StyledTypographyDark>
      <StyledTypographyLight variant='subtitle2' style={{ display: 'block' }}>
        {props.description}
      </StyledTypographyLight>
    </div>
  )
}

export function ImageEditField(props) {
  const [imagesList, setImagesList] = React.useState([])

  React.useEffect(() => {
    getImages(props.pageId, setImagesList)
  }, [props.pageId])

  React.useEffect(() => {}, [props])
  if (imagesList.length === 0) return <></>
  return (
    <DropdownWithCaptionField
      name='src'
      fieldName={props.fieldName}
      menu={imagesList}
      onChange={props.onChange}
      value={props.src}
    />
  )
}

export function BooleanEditField(props) {
  const classes = useStyles()

  return (
    <FormControl className={classes.textEditFormControl}>
      <FormControlLabel
        label={
          <StyledTypographyLight
            style={{
              fontSize: '1.125rem',
              fontWeight: '400',
            }}
          >
            {props.fieldName}
          </StyledTypographyLight>
        }
        control={
          <Checkbox
            checked={props.checked}
            onChange={props.onChange}
            name={props.name}
          />
        }
      />
    </FormControl>
  )
}
