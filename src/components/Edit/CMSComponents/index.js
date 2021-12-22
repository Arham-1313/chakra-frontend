import * as React from 'react'
import {
  Box,
  Divider,
  Typography,
  Button,
  FormControl,
  FormGroup
} from '@mui/material'
import useStyles from './CMSComponent.module.css'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { colors } from '../../../../styles/colors.module.css'

import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { getComponentJson } from './utils'

import {
  TextEditField,
  DropdownField,
  DropdownWithCaptionField,
  ContainerInfoHeader
} from './editFormFields'

const menu = [
  { value: '10', key: 'First Item', label: 'Label 1' },
  { value: '20', key: 'Second Item', label: 'Label 2' },
  { value: '30', key: 'Third Item', label: 'Label 3' },
  { value: '40', key: 'Fourth Item', label: 'Label 4' }
]

export function TabEditForm () {
  const classes = useStyles()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <div>
          <Typography
            variant='subtitle1'
            sx={typographyDark}
            style={{ display: 'block' }}
          >
            Tabs:
          </Typography>
          <Typography
            variant='subtitle2'
            sx={typographyLight}
            style={{ display: 'block' }}
          >
            Allows you to divide similar content into different factions
          </Typography>
        </div>
        <FormControl>
          <DropdownField
            menu={menu}
            label={'Type'}
            size={'small'}
            className={classes.typeSelect}
            fullWidth={true}
          />
        </FormControl>
      </div>
      <TextEditField fieldName='Tab title' size='small' rows={1} />
      <TextEditField fieldName='Tab title' size='large' rows={2} />
      <DropdownWithCaptionField fieldName='Option select' menu={menu} />
    </>
  )
}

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
    console.log('Here is Data', data)
    switch (props.componentType) {
      case 'Tabs':
        return <TabEditForm />
      default:
        return <></>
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
        <FormGroup>
          <SelectFormType componentType={'Tabs'} />
          <Box sx={buttonGroup}>
            <Button variant='outlined' sx={button}>
              Save Item
            </Button>
            <Button variant='contained' sx={button}>
              Save and add new Item
            </Button>
          </Box>
        </FormGroup>
      </Box>
    </div>
  )
}
