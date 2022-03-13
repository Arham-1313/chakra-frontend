import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import { FormHeader, TextEditField, DropdownWithCaptionField } from './editFormFields'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'

const iframeSizeList = [
  {label:'400px',key:'400px',value:'400px'},
  {label:'500px',key:'500px',value:'500px'},
  {label:'600px',key:'600px',value:'600px'},
  {label:'700px',key:'700px',value:'700px'},
]

export function IframeEditForm (props) {
  const classes = useStyles()

  const [data, setData] = React.useState(props.data)
  const editStore = useSelector(state => state.edit)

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

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  const dispatch = useDispatch()
  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Iframe'
          description='Allows you to add previews of Google Maps, PDFs, Youtube videos, and Social Media pages by using their embed link.'
        />
      </div>
      <TextEditField
        fieldName='Iframe source'
        rows={2}
        size='large'
        onChange={onChange}
        name='src'
        value={data.src ? data.src : ''}
      />
      <TextEditField
        fieldName='Iframe Title'
        rows={2}
        size='large'
        onChange={onChange}
        name='title'
        value={data.title ? data.title : ''}
      />
      <DropdownWithCaptionField
        name='height'
        onChange={onChange}
        fieldName='Option size select'
        menu={iframeSizeList}
        value={data.height}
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
