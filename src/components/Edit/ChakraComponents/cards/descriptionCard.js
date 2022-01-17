import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader, LinkEditField } from '../editFormFields'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

export function DescriptionCardEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChangeDesc = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeTitle = e => {
    const newData = data
    newData.children[0].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeLink = e => {
    const newData = data
    newData.children[2][e.target.name] = e.target.value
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
          <FormHeader title='Description Card' description='This is a desc' />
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
            value={data.children[0].innerText ? data.children[0].innerText : ''}
            maxLength={40}
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='normal'
            rows={1}
            value={data.children[1].innerText ? data.children[1].innerText : ''}
            maxLength={500}
          />
          <LinkEditField
            innerText={data.children[2].innerText}
            link={data.children[2].link}
            onChange={onChangeLink}
            maxLength={20}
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
