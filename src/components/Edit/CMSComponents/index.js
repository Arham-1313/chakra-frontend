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
  const componentId = useSelector(state => state.edit.activeComponentId)
  const isJsonLoaded = useSelector(state => state.edit.isLoaded)
  const jsonData = useSelector(state => state.edit.jsonData)
  const [data, setData] = useState({})

  useEffect(() => {
    if (isJsonLoaded === true) {
      setData(getComponentJson({ ...jsonData }, componentId))
    }
  })

  if (Object.keys(data).length !== 0) {
    // console.log('Here is Data', data)
    switch (data.label) {
      case 'Tabs':
        return <TabEditForm />
      case 'Description':
        return <DescriptionEditForm data={data} />
      case 'ArrowLink':
      case 'TextLink':
      case 'Button':
        return <LinkEditForm />
      case 'Image':
      case 'FluidImage':
        return <ImageEditForm />
      default:
        return <ImageEditForm />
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
        <SelectFormType />
      </Box>
    </div>
  )
}
