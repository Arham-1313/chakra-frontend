import * as React from 'react'
import useStyles from '../ChakraComponent.module.css'
import { TextEditField, FormHeader } from '../editFormFields'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

export function ContactCardEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChangeAddress = e => {
    const newData = data
    newData.children[2].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeTitle = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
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
          <FormHeader
            title='Contact Card'
            description='Add your address and other contact information'
          />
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
            maxLength={80}
            value={data.children[1].innerText ? data.children[1].innerText : ''}
          />
          <TextEditField
            name='address'
            onChange={onChangeAddress}
            fieldName='Address'
            size='normal'
            rows={1}
            maxLength={200}
            value={data.children[2].innerText ? data.children[2].innerText : ''}
          />
          <TextEditField
            name='contact'
            onChange={e => {
              const newData = data
              newData.children[4].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Phone Number'
            size='normal'
            rows={1}
            maxLength={25}
            value={data.children[4].innerText ? data.children[4].innerText : ''}
          />
          <TextEditField
            name='mail'
            onChange={e => {
              const newData = data
              newData.children[6].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Email Address'
            size='normal'
            rows={1}
            maxLength={80}
            value={data.children[6].innerText ? data.children[6].innerText : ''}
          />
          {data.children[7].children.map((socialIcon, index) => (
            <TextEditField
              key={socialIcon.key}
              name={socialIcon.type}
              fieldName={socialIcon.type}
              size='normal'
              rows={1}
              value={socialIcon.link ? socialIcon.link : '#'}
              onChange={e => {
                const newData = data
                data.children[7].children[index].link = e.target.value
                setData({ ...newData })
              }}
            />
          ))}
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
