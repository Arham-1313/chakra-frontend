import * as React from 'react'
import useStyles from './CMSComponent.module.css'
import { FormHeader } from './editFormFields'
import ComponentPalette from './ComponentPalette'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'
import { TextEditField } from './editFormFields'

import { setPageJson } from '../../../../redux/actions/Edit'

import { ImageEditField } from './editFormFields'

import { getParent, addChildComponentJSON } from './utils'

export function NormalAccordionEditForm (props) {
  const classes = useStyles()

  const [data, setData] = React.useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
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
        <FormHeader
          title='Accordian'
          description='Allows you to add things in an accordian'
        />
      </div>
      <TextEditField
        fieldName='Accordion Name'
        onChange={onChange}
        size='large'
        rows={1}
        value={data.children[0] ? data.children[0].innerText : ''}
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

export function ImageAccordionEditForm (props) {
  const classes = useStyles()

  const [data, setData] = React.useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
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
        <FormHeader
          title='Image Accordian'
          description='Allows you to add things in an accordian with Image!'
        />
      </div>
      <TextEditField
        fieldName='Accordion Name'
        onChange={onChange}
        size='large'
        rows={1}
        value={data.children[0] ? data.children[0].innerText : ''}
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

// Accordian Item Form -- This Item Component is common for both Normal as well as Image Accordian
// But while Normal accordian has Heading as a child, image one has image of course.
// For editing convenience, tpyography title etc are added in the parent itself. So to check if Item form
// to be rendered is Normal or Image, we check its children and then render it.
// Quite a hacky way and I am ashamed to do it :p -- Rishi

export function AccordionItemEditForm (props) {
  const classes = useStyles()

  const [data, setData] = React.useState(props.data)
  const editStore = useSelector(state => state.edit)
  const [isImageItem, setIsImageItem] = React.useState(false)

  const onChangeImage = e => {
    const newData = data
    newData.children[0].src = e.target.value
    setData({ ...newData })
  }

  const onChangeTitle = e => {
    const newData = data
    if (isImageItem) {
      newData.children[1].children[0].innerText = e.target.value
    } else {
      console.log('Changing Normal AAccordion')
      newData.children[0].innerText = e.target.value
    }
    setData({ ...newData })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
    console.log(
      getParent(editStore.activeComponentId, editStore.pageJson),
      getParent(editStore.activeComponentId, editStore.pageJson).label,
      getParent(editStore.activeComponentId, editStore.pageJson).label ===
        'ImageAccordion'
    )
    if (
      isImageItem === false &&
      getParent(editStore.activeComponentId, editStore.pageJson) !== null &&
      getParent(editStore.activeComponentId, editStore.pageJson).label ===
        'ImageAccordion'
    ) {
      setIsImageItem(true)
    }
  }, [])

  React.useEffect(() => {
    console.log('Re rendering with ', isImageItem)
  }, [isImageItem])

  React.useEffect(() => {
    setData({
      ...props.data
    })
    if (
      isImageItem === false &&
      getParent(editStore.activeComponentId, editStore.pageJson) !== null &&
      getParent(editStore.activeComponentId, editStore.pageJson).label ===
        'ImageAccordion'
    ) {
      setIsImageItem(true)
    }
  }, [props.data, editStore])

  const dispatch = useDispatch()

  const addComponent = entry => {
    let newJson = {}
    if (isImageItem === false) {
      newJson = addChildComponentJSON(
        data.id,
        entry[1].dummy_json,
        editStore.pageJson
      )
    } else {
      newJson = addChildComponentJSON(
        data.children[1].id,
        entry[1].dummy_json,
        editStore.pageJson
      )
    }
    dispatch(
      setPageJson(props.pageId, newJson, status => {
        if (status !== 200) {
          console.log('Error setting page JSON')
        }
      })
    )
  }

  const getTitle = () => {
    if (isImageItem !== true) {
      return data.children[0] ? data.children[0].innerText : ''
    } else {
      console.log(data.children)
      return data.children[1].children[0]
        ? data.children[1].children[0].innerText
        : ''
    }
  }

  const isPalletteVisible = () => {
    if (isImageItem !== true) {
      return data.children && data.children.length < 2
    } else {
      return (
        data.children &&
        data.children[1].children &&
        data.children[1].children.length < 2
      )
    }
  }

  return (
    <>
      {isImageItem === true && (
        <>
          <ImageEditField
            fieldName='Image Select'
            src={data.children[0].src}
            pageId={props.pageId}
            onChange={onChangeImage}
          />
        </>
      )}
      <TextEditField
        fieldName='Item Title'
        onChange={onChangeTitle}
        size='large'
        rows={1}
        value={getTitle()}
      />
      {isPalletteVisible() && (
        <ComponentPalette
          pageId={props.pageId}
          addComponent={addComponent}
          componentLabel='Item'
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
