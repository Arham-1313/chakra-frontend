import * as React from 'react'
import { Box, Divider, Button, FormGroup } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import { colors } from '../../../../styles/colors.module.css'

import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { getComponentJson } from './utils'

import { ContainerInfoHeader } from './editFormFields'

import { DescriptionEditForm } from './description'
import { TabEditForm } from './tabs'
import { LinkEditForm } from './link'
import { ImageEditForm } from './image'

function SelectFormType (props) {
  const editStore = useSelector(state => state.edit)
  const [data, setData] = useState({})

  useEffect(() => {
    if (editStore.isLoaded === true) {
      setData(
        getComponentJson({ ...editStore.jsonData }, editStore.activeComponentId)
      )
    }
  }, [editStore])

  if (Object.keys(data).length !== 0) {
    switch (data.label) {
      case 'Tabs':
        return <TabEditForm pageId={props.pageId} />
      case 'Description':
        return <DescriptionEditForm data={data} pageId={props.pageId} />
      case 'ArrowLink':
        return (
          <LinkEditForm data={data} pageId={props.pageId} type='arrow_link' />
        )
      case 'TextLink':
        return (
          <LinkEditForm data={data} pageId={props.pageId} type='text_link' />
        )
      case 'Button':
        return (
          <LinkEditForm data={data} pageId={props.pageId} type='button_link' />
        )
      case 'Image':
      case 'FluidImage':
        return <ImageEditForm pageId={props.pageId} />
      default:
        return <ImageEditForm pageId={props.pageId} />
    }
  } else {
    // Correct this to return correct loaded screen
    return <></>
  }
}

export default function EditForm (props) {
  const classes = useStyles()
  const containerType = 'halfWidthContainer' // Will come from props

  return (
    <div>
      <Box fullWidth className={classes.editBox}>
        <ContainerInfoHeader containerType={containerType} />
        <Divider
          sx={{ borderBottomColor: colors.ns6, borderBottomWidth: '1px' }}
          variant='inset'
        />
        <SelectFormType pageId={props.pageId} />
      </Box>
    </div>
  )
}
