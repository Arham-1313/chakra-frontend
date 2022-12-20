import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import useStyles from '../ChakraComponent.module.css'
import {
  TextEditField,
  LinkEditField,
  FormHeader,
  ImageEditField,
  DropdownWithCaptionField
} from '../editFormFields'
import { components } from '../config'
import { SaveButtonGroup } from '../saveButtonGroup'

export function ImageCardEditForm (props) {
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
    newData.children[1].children[2][e.target.name] = e.target.value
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
        <FormHeader title='Image Card' description='This is a desc' />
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
            maxLength={300}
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
          {data.children[1].children.length === 3 && (
            <LinkEditField
              innerText={data.children[1].children[2].innerText}
              link={data.children[1].children[2].link}
              onChange={onChangeLink}
              maxLength={20}
            />
          )}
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

export function SpotlightCardEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeImage = e => {
    const newData = data
    newData.children[0].src = e.target.value
    setData({ ...newData })
  }

  const onChangeCaption = e => {
    const newData = data
    newData.caption = e.target.value
    setData({ ...newData })
  }

  const onChangeLink = e => {
    const newData = data
    newData.link = e.target.value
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
        <div>
          <FormHeader title='Spotlight Card' description='This is a desc' />
        </div>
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
            name='caption'
            onChange={onChangeCaption}
            fieldName='Caption'
            size='small'
            rows={1}
            value={data.caption ? data.caption : ''}
          />
          <TextEditField
            name='link'
            onChange={onChangeLink}
            fieldName='Link'
            size='small'
            rows={1}
            value={data.link ? data.link : ''}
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
