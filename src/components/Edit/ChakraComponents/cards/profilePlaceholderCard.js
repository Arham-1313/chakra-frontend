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
import { iconList } from '../icon'

export function ProfilePlaceholderEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)
  const [icon, setIcon] = useState(props.data.children[0])
  const [desc, setDesc] = useState(props.data.children[1])
  const onChangeIcon = e => {
    setIcon({
      ...icon,
      'data-icon': e.target.value
    })
  }
  const onChangeHeading = e => {
    const newJson = data
    newJson.children[1].children[0].innerText = e.target.value
    setDesc({ ...newJson })
  }
  const onChangeLink = e => {
    const newJson = data
    newJson.link = e.target.value
    setDesc({ ...newJson })
  }
  const onChangeDesc = e => {
    const newJson = data
    newJson.children[1].children[1].innerText = e.target.value
    setDesc({ ...newJson })
  }

  useEffect(() => {
    setData({
      ...data,
      children: [icon, desc]
    })
  }, [icon, desc])

  useEffect(() => {
    setData({
      ...props.data
    })
    setIcon({
      ...props.data.children[0]
    })
    setDesc({
      ...props.data.children[1]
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
      {icon['data-icon'] && (
        <DropdownWithCaptionField
          fieldName='Select Placeholder Icon'
          menu={iconList}
          name='label'
          label='Label'
          onChange={onChangeIcon}
          value={icon['data-icon']}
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
