import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'

import {
  TextEditField,
  DropdownWithCaptionField,
  FormHeader
} from '../editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { iconList, iconSizeList } from '../icon'

export function ProfilePlaceholderEditForm(props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)
  const [desc, setDesc] = useState(props.data.children[1])
  const onChangeIcon = e => {
    const newJson = data
    newJson.children[0]['data-icon'] = e.target.value
    setData({ ...newJson })
  }
  const onChangeIconSize = e => {
    const newJson = data
    newJson.children[0]['data-icon-size'] = e.target.value
    setData({ ...newJson })
  }
  const onChangeHeading = e => {
    const newJson = data
    newJson.children[1].children[0].innerText = e.target.value
    setData({ ...newJson })
  }
  const onChangeLink = e => {
    const newJson = data
    newJson.link = e.target.value
    setData({ ...newJson })
  }
  const onChangeDesc = e => {
    const newJson = data
    newJson.children[1].children[1].innerText = e.target.value
    setData({ ...newJson })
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
          title='Profile Placeholder'
          description='This is a profile placeholder Form'
        />
      </div>
      {data.children[0] && (
        <DropdownWithCaptionField
          fieldName='Select Placeholder Icon'
          menu={iconList}
          name='label'
          label='Label'
          onChange={onChangeIcon}
          value={data.children[0]['data-icon']}
        />
      )}
      {data.children[0] && (
        <DropdownWithCaptionField
          name='data-icon-size'
          onChange={onChangeIconSize}
          fieldName='Select Icon Size'
          menu={iconSizeList}
          value={data.children[0]['data-icon-size']}
        />
      )}

      <TextEditField
        fieldName='Heading'
        size='small'
        rows={1}
        name='heading'
        value={
          data.children[1].children[0]
            ? data.children[1].children[0].innerText
            : ''
        }
        onChange={onChangeHeading}
        maxLength={200}
      />
      <TextEditField
        fieldName='Description'
        size='small'
        rows={1}
        name='desc'
        value={
          data.children[1].children[1]
            ? data.children[1].children[1].innerText
            : ''
        }
        onChange={onChangeDesc}
        maxLength={200}
      />
      <TextEditField
        fieldName='Link'
        size='small'
        rows={1}
        name='link'
        value={data.link ? data.link : ''}
        onChange={onChangeLink}
        maxLength={200}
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