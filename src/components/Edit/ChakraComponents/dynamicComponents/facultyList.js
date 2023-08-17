import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader, BooleanEditField } from '../editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

export function FacultyListEditForm(props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)
  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    })
  }
  const onBooleanChange = e => {
    setData({
      ...data,
      [e.target.name]: Boolean(e.target.checked).toString(),
    })
  }

  useEffect(() => {
    setData({
      ...props.data,
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Faculty List'
          description='Add department code and we will generate the faculty list according to ChannelI data'
        />
      </div>
      <TextEditField
        fieldName='Department Code'
        size='small'
        rows={1}
        name='department_code'
        value={data.department_code}
        onChange={onChange}
        maxLength={5}
      />
      <BooleanEditField
        fieldName='Show Retired Faculties'
        onChange={onBooleanChange}
        checked={
          data.show_retired_faculty === 'true' ||
          data.show_retired_faculty === undefined
        }
        name='show_retired_faculty'
      />
      <BooleanEditField
        fieldName='Show Ex Faculties'
        onChange={onBooleanChange}
        checked={data.show_ex_faculty === 'true'}
        name='show_ex_faculty'
      />
      <BooleanEditField
        fieldName='Show Adjunct Faculties'
        onChange={onBooleanChange}
        checked={data.show_adjunct_faculty === 'true'}
        name='show_adjunct_faculty'
      />
      <BooleanEditField
        fieldName='Show Visiting Faculties'
        onChange={onBooleanChange}
        checked={data.show_visiting_faculty === 'true'}
        name='show_visiting_faculty'
      />
      <BooleanEditField
        fieldName='Show Professor Of Practice'
        onChange={onBooleanChange}
        checked={data.show_professor_of_practice === 'true'}
        name='show_professor_of_practice'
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
