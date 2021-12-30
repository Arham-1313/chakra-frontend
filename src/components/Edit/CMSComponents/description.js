import * as React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { FormGroup } from '@material-ui/core'
import useStyles from './CMSComponent.module.css'
import { TextEditField, FormHeader } from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

export function DescriptionEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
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
        <FormHeader title='Description' description='This is a desc' />
      </div>
      <TextEditField
        fieldName='Description'
        size='large'
        rows={3}
        value={data.innerText}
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
