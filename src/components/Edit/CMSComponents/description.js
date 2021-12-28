import * as React from 'react'
import { useState, useEffect } from 'react'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import { useDispatch, useSelector } from 'react-redux'

import { Typography, Box, Button, FormGroup } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { TextEditField } from './editFormFields'
import { save, saveAndAdd } from './utils'

export function DescriptionEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const [disabled, setDisabled] = useState(false)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    setData({
      ...data,
      innerText: e.target.value
    })
  }

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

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
        value={data.innerText}
        onChange={onChange}
      />
      <Box sx={buttonGroup}>
        <Button
          variant='outlined'
          onClick={() => {
            setDisabled(true)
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
            setDisabled(true)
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
    </FormGroup>
  )
}
