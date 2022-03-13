import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from './ChakraComponent.module.css'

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
        <FormHeader title='Image' description='First go to the manage page and through add assets, add the image you wish to. Then select it here.' />
      </div>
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
