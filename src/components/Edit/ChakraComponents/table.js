import * as React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { FormGroup } from '@material-ui/core'
import useStyles from './ChakraComponent.module.css'
import { TextEditField, FormHeader } from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

export function TableEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    setData({
      ...data,
      src: e.target.value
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
        <FormHeader
          title='Table'
          description='Add your CSV (supported-type, without UTF characters) here. To add links in the table, use this format [TEXT](url).'
        />
      </div>
      <TextEditField
        fieldName='CSV File link'
        size='small'
        rows={1}
        value={data.src}
        onChange={onChange}
      />
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </FormGroup>
  )
}
