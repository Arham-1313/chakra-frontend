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

export function ImageEditForm(props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})

  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeImage = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }
  const onChangeCarouselHeader = e => {
    const newData = data;
    newData.children[0].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeCarouselBody = e => {
    const newData = data;
    newData.children[1].innerText = e.target.value
    setData({ ...newData })
  }

  React.useEffect(() => {
    const newData = props.data;
    if (props.data.children === undefined || props.data?.children.length == 0) {
      // append head and body for all existing pages.
      newData.children = []
      newData.children.push(
        { label: 'TypographyText', innerText: '', type: 'section-heading' },
        { label: 'TypographyText', innerText: '', type: 'intro-text' }
      )
    }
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
        onChange={onChangeImage}
      />
      <TextEditField
        name='alt'
        onChange={onChangeImage}
        fieldName='Alt Text'
        size='small'
        rows={1}
        value={data.alt ? data.alt : 'There is an image here'}
      />
      <TextEditField
        name='contentLink'
        onChange={onChangeImage}
        fieldName='Link for image (optional)'
        size='small'
        rows={1}
        value={data.contentLink ? data.contentLink : ''}
      />
      {data.children && props.type == 'FluidImage' &&
        <>
          <TextEditField
            name='carouselHeader'
            fieldName='Carousel Header'
            size='small'
            rows={1}
            onChange={onChangeCarouselHeader}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
          />
          <TextEditField
            name='carouselBody'
            fieldName='Carousel Body'
            size='small'
            rows={3}
            onChange={onChangeCarouselBody}
            value={data.children[1].innerText ? data.children[1].innerText : ''}
          />
        </>
      }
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
