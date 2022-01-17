import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader } from '../editFormFields'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

export function NumberedCardEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChangeDesc = e => {
    const newData = data
    newData.children[0].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeTitle = e => {
    const newData = data
    newData.title = e.target.value
    setData({ ...newData })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <div>
          <FormHeader title='Numbered Card' description='This is a desc' />
        </div>
      </div>
      {data.children && (
        <>
          <TextEditField
            name='title'
            onChange={onChangeTitle}
            fieldName='Title'
            size='small'
            rows={1}
            value={data.title ? data.title : ''}
            maxLength={80}
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='normal'
            rows={1}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
            maxLength={400}
          />
        </>
      )}

      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}
