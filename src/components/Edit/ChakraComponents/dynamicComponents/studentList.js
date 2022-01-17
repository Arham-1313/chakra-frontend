import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import {
  TextEditField,
  DropdownWithCaptionField,
  FormHeader
} from '../editFormFields'

import { degreeChoices } from './utils/degreeChoices'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

const yearChoices = [
  { value: '1', key: '1', label: '1' },
  { value: '2', key: '2', label: '2' },
  { value: '3', key: '3', label: '3' },
  { value: '4', key: '4', label: '4' },
  { value: '5', key: '5', label: '5' }
]

export function StudentListEditForm (props) {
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
          title='Student List'
          description='Add degree, branch and year, and we will generate the student list according to ChannelI data'
        />
      </div>
      <DropdownWithCaptionField
        fieldName='Select degree'
        menu={degreeChoices}
        name='degree'
        label='degree'
        onChange={onChange}
        value={data.degree}
      />
      <TextEditField
        fieldName='Branch'
        size='small'
        rows={1}
        name='branch'
        value={data.branch}
        onChange={onChange}
        maxLength={80}
      />
      <DropdownWithCaptionField
        fieldName='Select year'
        menu={yearChoices}
        name='year'
        label='year'
        onChange={onChange}
        value={data.year}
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
