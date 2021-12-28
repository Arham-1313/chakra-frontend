import * as React from 'react'
import useStyles from './CMSComponent.module.css'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import { Typography, Box, Button, FormGroup } from '@mui/material'

import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { TextEditField, DropdownWithCaptionField } from './editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { setPageJson } from '../../../../redux/actions/Edit'
import {
  setComponentJSON,
  addChildComponentJSON,
  save,
  saveAndAdd
} from './utils'

const linkChoices = [
  { value: 'TextLink', key: 'text_link', label: 'Text Link' },
  { value: 'ArrowLink', key: 'arrow_link', label: 'Arrow Link' },
  { value: 'Button', key: 'button_link', label: 'Button' }
]

export function LinkEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <Typography
          variant='subtitle1'
          sx={typographyDark}
          style={{ display: 'block' }}
        >
          Links:
        </Typography>
        <Typography
          variant='subtitle2'
          sx={typographyLight}
          style={{ display: 'block' }}
          label='innerText'
        >
          Allows you to insert links
        </Typography>
      </div>
      <TextEditField
        fieldName='Link Text'
        size='small'
        rows={1}
        name='innerText'
        value={data.innerText}
        onChange={onChange}
      />
      <TextEditField
        fieldName='Link'
        size='small'
        rows={1}
        name='link'
        value={data.link}
        onChange={onChange}
      />
      <DropdownWithCaptionField
        fieldName='Select link type'
        menu={linkChoices}
        name='label'
        label='Label'
        onChange={onChange}
        value={data.label}
      />
      <Box sx={buttonGroup}>
        <Button
          variant='outlined'
          onClick={() => {
            save(
              dispatch,
              props.pageId,
              editStore.activeComponentId,
              data,
              editStore.pageJson
            )
          }}
          sx={button}
        >
          Save Item
        </Button>
        <Button
          variant='contained'
          onClick={() => {
            saveAndAdd(
              dispatch,
              props.pageId,
              editStore.activeComponentId,
              data,
              editStore.pageJson
            )
          }}
          sx={button}
        >
          Save and add new Item
        </Button>
      </Box>
    </>
  )
}
