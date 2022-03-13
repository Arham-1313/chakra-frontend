import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import {
  TextEditField,
  DropdownWithCaptionField,
  FormHeader
} from './editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'

const linkChoices = [
  { value: 'TextLink', key: 'text_link', label: 'Text Link' },
  { value: 'ArrowLink', key: 'arrow_link', label: 'Arrow Link' },
  { value: 'Button', key: 'button_link', label: 'Button' }
]

export function LinkEditForm (props) {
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
        <FormHeader title='Links' description=' Allows you to insert links and buttons. Can be used for inter-linking of pages.' />
      </div>
      <TextEditField
        fieldName='Link Text'
        size='small'
        rows={1}
        name='innerText'
        value={data.innerText}
        onChange={onChange}
        maxLength={85}
      />
      <TextEditField
        fieldName='Link'
        size='small'
        rows={1}
        name='link'
        value={data.link}
        onChange={onChange}
      />
      <DropdownWithCaptionField
        fieldName='Select link type'
        menu={linkChoices}
        name='label'
        label='Label'
        onChange={onChange}
        value={data.label}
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
