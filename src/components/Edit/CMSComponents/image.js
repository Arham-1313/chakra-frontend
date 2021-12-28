import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'

import { Typography } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { TextEditField, DropdownWithCaptionField } from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

async function getImages (pageId, callback) {
  try {
    const res = await axios.get(
      `http://localhost:8000/generator/image?xml_page_pk=${pageId.toString()}`
    )
    callback(res.data.images)
  } catch (err) {
    console.log(err)
  }
}

export function ImageEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const [imagesList, setImagesList] = React.useState([])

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
    getImages(props.pageId, setImagesList)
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
        <div>
          <Typography
            variant='subtitle1'
            sx={typographyDark}
            style={{ display: 'block' }}
          >
            Image:
          </Typography>
          <Typography
            variant='subtitle2'
            sx={typographyLight}
            style={{ display: 'block' }}
          >
            Allows you to insert images
          </Typography>
        </div>
      </div>
      <DropdownWithCaptionField
        name='label'
        onChange={onChange}
        fieldName='Option select'
        menu={menu}
        value={data.label ? data.label : props.type}
      />
      {imagesList.length !== 0 && (
        <DropdownWithCaptionField
          name='src'
          fieldName='Image select'
          menu={imagesList}
          onChange={onChange}
          value={data.src}
        />
      )}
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
