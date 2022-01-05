import * as React from 'react'
import useStyles from '../CMSComponent.module.css'
import { TextEditField, FormHeader, ImageEditField } from '../editFormFields'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'

export function QuoteCardEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)

  const editStore = useSelector(state => state.edit)

  const onChangeDesc = e => {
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
          <FormHeader
            title='Quote Card'
            description='Add quotes with reference'
          />
        </div>
      </div>
      {data.children && (
        <>
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='normal'
            rows={1}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
            maxLength={700}
          />
          <TextEditField
            name='link'
            onChange={e => {
              const newData = data
              newData.children[1].link = e.target.value
              setData({ ...newData })
            }}
            fieldName='Read More Link'
            size='small'
            rows={1}
            value={data.children[1].link ? data.children[1].link : ''}
          />
          <ImageEditField
            fieldName='Quotee Picture'
            src={data.children[3].src}
            pageId={props.pageId}
            onChange={e => {
              const newData = data
              newData.children[3].src = e.target.value
              setData({ ...newData })
            }}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[4].children[0].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Quotee name'
            size='small'
            rows={1}
            value={
              data.children[4].children[0].innerText
                ? data.children[4].children[0].innerText
                : ''
            }
            maxLength={80}
          />
          <TextEditField
            onChange={e => {
              const newData = data
              newData.children[4].children[1].innerText = e.target.value
              setData({ ...newData })
            }}
            fieldName='Quotee Designation'
            size='small'
            rows={1}
            value={
              data.children[4].children[1].innerText
                ? data.children[4].children[1].innerText
                : ''
            }
            maxLength={80}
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
