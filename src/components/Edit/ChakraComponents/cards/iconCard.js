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

export function IconCardEditForm(props) {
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
  const onChangeIconSize = e => {
    setIcon({
      ...icon,
      'data-icon-size': e.target.value
    })
  }
  const onChangeDesc = e => {
    setDesc({
      ...desc,
      innerText: e.target.value
    })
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
        <FormHeader title='Icon Card' description='This is a desc' />
      </div>
      {icon['data-icon'] && (
        <DropdownWithCaptionField
          fieldName='Select Icon'
          menu={iconList}
          name='label'
          label='Label'
          onChange={onChangeIcon}
          value={icon['data-icon']}
        />
      )}
      {icon['data-icon-size'] && (
        <DropdownWithCaptionField
          name='data-icon-size'
          onChange={onChangeIconSize}
          fieldName='Select Icon Size'
          menu={iconSizeList}
          value={icon['data-icon-size']}
        />
      )}

      <TextEditField
        fieldName='Description'
        size='small'
        rows={1}
        name='desc'
        value={desc.innerText}
        onChange={onChangeDesc}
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