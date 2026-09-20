import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import {
  TextEditField,
  DropdownWithCaptionField,
  FormHeader
} from '../editFormFields'

import { degreeChoices } from './utils/degreeChoices'
import { branchChoices } from './utils/branchChoices'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

// Ph.D. scholars run well past the five years a UG or PG programme takes
const yearChoices = Array.from({ length: 10 }, (_, index) => {
  const year = String(index + 1)
  return { value: year, key: year, label: year }
})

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
      fieldName='Select Branch'
      menu={branchChoices}
      name='branch'
      label='branch'
      onChange={onChange}
      value={data.branch}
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
