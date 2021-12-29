import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'

import { Typography } from '@mui/material'
import useStyles from '../CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../../styles/typography.module.css'
import {
  TextEditField,
  DropdownWithCaptionField,
  LinkEditField
} from '../editFormFields'
import { SaveButtonGroup } from '../saveButtonGroup'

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

export function CompleteInfoCardEditForm (props) {
  const classes = useStyles()
  const [data, setData] = React.useState({})
  const [imagesList, setImagesList] = React.useState([])
  const dispatch = useDispatch()
  const editStore = useSelector(state => state.edit)

  const onChangeImage = e => {
    const newData = data
    newData.children[0].src = e.target.value
    setData({ ...newData })
  }

  const onChangeHeading = e => {
    const newData = data
    newData.children[1].children[1].innerText = e.target.value
    setData({ ...newData })
  }
  const onChangeDesc = e => {
    const newData = data
    newData.children[2].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeLink = e => {
    const newData = data
    newData.children[1].children[0][e.target.name] = e.target.value
    setData({ ...newData })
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

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <div>
          <Typography
            variant='subtitle1'
            sx={typographyDark}
            style={{ display: 'block' }}
          >
            ImageCard:
          </Typography>
          <Typography
            variant='subtitle2'
            sx={typographyLight}
            style={{ display: 'block' }}
          >
            Allows you to insert images with content
          </Typography>
        </div>
      </div>
      {data.children && (
        <>
          {imagesList.length !== 0 && (
            <DropdownWithCaptionField
              name='src'
              fieldName='Image select'
              menu={imagesList}
              onChange={onChangeImage}
              value={data.children[0].src}
            />
          )}
          <LinkEditField
            innerText={data.children[1].children[0].innerText}
            link={data.children[1].children[0].link}
            onChange={onChangeLink}
          />
          <TextEditField
            name='heading'
            onChange={onChangeHeading}
            fieldName='Heading'
            size='normal'
            rows={2}
            value={
              data.children[1].children[1].innerText
                ? data.children[1].children[1].innerText
                : ''
            }
          />
          <TextEditField
            name='description'
            onChange={onChangeDesc}
            fieldName='Description'
            size='large'
            rows={3}
            value={data.children[2].innerText ? data.children[2].innerText : ''}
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
