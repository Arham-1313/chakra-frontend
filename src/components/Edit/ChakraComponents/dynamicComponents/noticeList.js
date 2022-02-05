import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader } from '../editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

export function NoticeListEditForm (props) {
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
        <FormHeader
          title='Notice List'
          description='Add banner name, and we will generate the notice list according to ChannelI data'
        />
      </div>
      <TextEditField
        fieldName='Banner name'
        size='small'
        rows={1}
        name='banner-name'
        value={data['banner-name']}
        onChange={onChange}
        maxLength={100}
      />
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
