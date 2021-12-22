import * as React from 'react'
import { useState } from 'react'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'

import { Typography, Box, Button, FormGroup } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { TextEditField } from './editFormFields'
import { setComponentJSON, addChildComponentJSON } from './utils'
import { setPageJSON } from '../../../../redux/actions/Edit/index'
export function DescriptionEditForm (props) {
  const classes = useStyles()
  const jsonData = useSelector(state => state.edit.jsonData)
  const [data, setData] = useState(props.data)
  const maxIdUsed = useSelector(state => state.edit.maxIdUsed)

  const onChange = e => {
    setData({
      ...props.data,
      innerText: e.target.value
    })
  }
  useEffect(() => {
    console.log(props.data)
    setData({
      ...props.data
    })
  }, [props.data])

  const dispatch = useDispatch()
  const save = () => {
    dispatch(setPageJSON(setComponentJSON(data.id, data, jsonData)))
  }

  const saveAndAdd = () => {
    let newJson = setComponentJSON(data.id, data, jsonData)
    const newDesc = {
      innerText: '',
      id: maxIdUsed + 1,
      label: 'Description'
    }
    newJson = addChildComponentJSON(data.id, newDesc, newJson)
    console.log(newJson)
    dispatch(setPageJSON(newJson))
  }
  return (
    <FormGroup>
      <div className={classes.typeSelectHeader}>
        <Typography
          variant='subtitle1'
          sx={typographyDark}
          style={{ display: 'block' }}
        >
          Description:
        </Typography>
        <Typography
          variant='subtitle2'
          sx={typographyLight}
          style={{ display: 'block' }}
        >
          Add any test that you need
        </Typography>
      </div>
      <TextEditField
        fieldName='Description'
        size='large'
        rows={3}
        defaultValue={props.data.innerText}
        onChange={onChange}
      />
      <Box sx={buttonGroup}>
        <Button variant='outlined' onClick={save} sx={button}>
          Save Item
        </Button>
        <Button variant='contained' onClick={saveAndAdd} sx={button}>
          Save and add new Item
        </Button>
      </Box>
    </FormGroup>
  )
}
