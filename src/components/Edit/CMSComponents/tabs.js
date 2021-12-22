import * as React from 'react'
import { Typography, FormControl } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import {
  TextEditField,
  DropdownField,
  DropdownWithCaptionField
} from './editFormFields'

export function TabEditForm () {
  const classes = useStyles()

  const menu = [
    { value: '10', key: 'First Item', label: 'Label 1' },
    { value: '20', key: 'Second Item', label: 'Label 2' },
    { value: '30', key: 'Third Item', label: 'Label 3' },
    { value: '40', key: 'Fourth Item', label: 'Label 4' }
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
            label='Type'
            size='small'
            className={classes.typeSelect}
            fullWidth
          />
        </FormControl>
      </div>
      <TextEditField fieldName='Tab title' size='small' rows={1} />
      <TextEditField fieldName='Tab title' size='large' rows={2} />
      <DropdownWithCaptionField fieldName='Option select' menu={menu} />
    </>
  )
}
