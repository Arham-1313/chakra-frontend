import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from './CMSComponent.module.css'

import {
  TextEditField,
  DropdownWithCaptionField,
  FormHeader,
  ImageEditField
} from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

export function ImageEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})

  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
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

  const menu = [
    { value: 'Image', key: '1', label: 'Image' },
    { value: 'FluidImage', key: '2', label: 'Fluid Image' }
  ]

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Image' description='This is a desc' />
      </div>
      <DropdownWithCaptionField
        name='label'
        onChange={onChange}
        fieldName='Option select'
        menu={menu}
        value={data.label ? data.label : props.type}
      />
      <ImageEditField
        fieldName='Image Select'
        src={data.src}
        pageId={props.pageId}
        onChange={onChange}
      />
      <TextEditField
        name='alt'
        onChange={onChange}
        fieldName='Alt Text'
        size='small'
        rows={1}
        value={data.alt ? data.alt : 'There is an image here'}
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
