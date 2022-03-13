import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import {
  FormHeader,
  DropdownWithCaptionField,
  LinkEditField
} from './editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'

export function MultiButtonEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  const onChangeFirstLink = e => {
    const newData = data
    newData.children[0][e.target.name] = e.target.value
    setData({ ...newData })
  }

  const onChangeSecondLink = e => {
    const newData = data
    newData.children[1][e.target.name] = e.target.value
    setData({ ...newData })
  }

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='MultiButton' description='This is MultiButton for the primary and secondary action.' />
      </div>
      <LinkEditField
        linkTitle='First Link'
        innerText={data.children[0] ? data.children[0].innerText : ''}
        link={data.children[0] ? data.children[0].link : '#'}
        onChange={onChangeFirstLink}
        maxLength={20}
      />
      <LinkEditField
        linkTitle='Second Link'
        innerText={data.children[1] ? data.children[1].innerText : ''}
        link={data.children[1] ? data.children[1].link : '#'}
        onChange={onChangeSecondLink}
        maxLength={20}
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
