import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'
import { components } from '../config'
import { TextEditField, FormHeader, ImageEditField, DropdownWithCaptionField } from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'

export function ImageDescCardEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeImage = e => {
    const newData = data
    newData.children[0].src = e.target.value
    setData({ ...newData })
  }

  const onChangeHeading = e => {
    const newData = data
    newData.children[1].children[0].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeDesc = e => {
    const newData = data
    newData.children[1].children[1].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeLink = e => {
    const newData = data
    newData.children[1].children[0].link = e.target.value
    setData({ ...newData })
  }
  const onChangeAlignment = e => {
    const newData = data
    newData.children[1].children[1].alignment = e.target.value
    setData({ ...newData })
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

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Image Description Card'
          description='This is an Image Description Card'
        />
      </div>
      {data.children && (
        <>
          <ImageEditField
            fieldName='Image Select'
            src={data.children[0].src}
            pageId={props.pageId}
            onChange={onChangeImage}
          />
          <TextEditField
            name='heading'
            onChange={onChangeHeading}
            fieldName='Heading'
            size='small'
            rows={1}
            value={
              data.children[1].children[0].innerText
                ? data.children[1].children[0].innerText
                : ''
            }
            maxLength={80}
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='small'
            rows={1}
            value={
              data.children[1].children[1].innerText
                ? data.children[1].children[1].innerText
                : ''
            }
            maxLength={1200}
          />
          <TextEditField
            value={
              data.children[1].children[0].link
            }
            onChange={onChangeLink}
            name='Link'
            fieldName='Link'
            size='small'
            rows={1}
          />
          <DropdownWithCaptionField
            name='label'
            onChange={onChangeAlignment}
            fieldName='Alignment'
            menu={components.Description.optional_fields.alignment}
            value={
              data.children[1].children[1].alignment
                ? data.children[1].children[1].alignment
                : components.Description.optional_fields.alignment[3]
            }
          />
        </>
      )}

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
