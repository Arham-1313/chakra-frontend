import * as React from 'react'
import useStyles from './CMSComponent.module.css'
import {
  TextEditField,
  FormHeader,
  DropdownWithCaptionField
} from './editFormFields'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'
import { iconList } from './icon'

export function ListEditForm (props) {
  const [data, setData] = React.useState({})
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  const dispatch = useDispatch()

  const menu = [
    { value: 'BasicList', key: '1', label: 'Basic List' },
    { value: 'BlueBasicList', key: '2', label: 'Blue Basic List' }
  ]

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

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
  }, [props.data, editStore])

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Icon' description='This is a desc' />
      </div>
      {data.label && (
        <DropdownWithCaptionField
          name='label'
          onChange={onChange}
          fieldName='List select'
          menu={menu}
          value={data.label}
        />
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

export function BulletedListEditForm (props) {
  const [data, setData] = React.useState({})
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  const dispatch = useDispatch()
  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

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
  }, [props.data, editStore])

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='Icon' description='This is a desc' />
      </div>
      {data['data-icon'] && (
        <DropdownWithCaptionField
          name='data-icon'
          onChange={onChange}
          fieldName='Option select'
          menu={iconList}
          value={data['data-icon']}
        />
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

export function ListItemEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChangeDesc = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeTitle = e => {
    const newData = data
    newData.children[0].innerText = e.target.value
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

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <div>
          <FormHeader title='List Item' description='This is a desc' />
        </div>
      </div>
      {data.children && (
        <>
          <TextEditField
            name='title'
            onChange={onChangeTitle}
            fieldName='Title'
            size='small'
            rows={1}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
          />
          {data.children[1] && data.children[1] !== undefined && (
            <TextEditField
              name='description'
              onChange={onChangeDesc}
              fieldName='Description'
              size='normal'
              rows={1}
              value={
                data.children[1].innerText ? data.children[1].innerText : ''
              }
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

export function NoticeItemEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onNoticeTitleChange = e => {
    const newData = data
    newData.children[0].children[0].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onNoticeDateChange = e => {
    const newData = data
    newData.children[0].children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Noticeboard Item'
          description='Add tour notice item here. Dont forget to fill the title bar child!'
        />
      </div>

      <TextEditField
        fieldName='Notice Title'
        size='large'
        rows={3}
        value={
          data.children[0].children[0]
            ? data.children[0].children[0].innerText
            : ''
        }
        onChange={onNoticeTitleChange}
      />
      <TextEditField
        fieldName='Notice Date'
        size='large'
        rows={3}
        value={
          data.children[0].children[1]
            ? data.children[0].children[1].innerText
            : ''
        }
        onChange={onNoticeDateChange}
      />
      <TextEditField
        fieldName='Notice Description'
        size='large'
        rows={3}
        value={data.children[1] ? data.children[1].innerText : ''}
        onChange={onChange}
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
