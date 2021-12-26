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

import { setPageJSON } from '../../../../redux/actions/Edit'
import { setComponentJSON, addChildComponentJSON } from './utils'

export function LinkEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const [disabled, setDisabled] = useState(false)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
    console.log('Change', data, e)
  }

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()
  const save = () => {
    dispatch(
      setPageJSON(
        props.pageId,
        setComponentJSON(editStore.activeComponentId, data, editStore.jsonData)
      )
    )
  }

  const saveAndAdd = () => {
    let newJson = setComponentJSON(data.id, data, editStore.jsonData)
    const newItem = data
    newJson = addChildComponentJSON(data.id, newItem, newJson)
    dispatch(setPageJSON(props.pageId, newJson))
  }

  const menu = [
    { value: 'TextLink', key: 'text_link', label: 'Text Link' },
    { value: 'ArrowLink', key: 'arrow_link', label: 'Arrow Link' },
    { value: 'Button', key: 'button_link', label: 'Button' }
  ]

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
        fieldName='Option select'
        menu={menu}
        name='label'
        label='Label'
        onChange={onChange}
        value={data.label}
      />
      <Box sx={buttonGroup}>
        <Button
          variant='outlined'
          onClick={() => {
            setDisabled(true)
            save()
          }}
          sx={button}
        >
          Save Item
        </Button>
        <Button
          variant='contained'
          onClick={() => {
            setDisabled(true)
            saveAndAdd()
          }}
          sx={button}
        >
          Save and add new Item
        </Button>
      </Box>
    </>
  )
}
