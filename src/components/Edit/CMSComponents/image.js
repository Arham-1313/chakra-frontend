import * as React from 'react'
import { Typography } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { TextEditField, DropdownWithCaptionField } from './editFormFields'

export function ImageEditForm () {
  const classes = useStyles()

  const menu = [
    { value: '10', key: 'First Item', label: 'Image' },
    { value: '20', key: 'Second Item', label: 'Fluid Image' }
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
            Links:
          </Typography>
          <Typography
            variant='subtitle2'
            sx={typographyLight}
            style={{ display: 'block' }}
          >
            Allows you to insert images
          </Typography>
        </div>
        {/* <FormControl>
          <DropdownField
            menu={menu}
            label='Type'
            size='small'
            className={classes.typeSelect}
            fullWidth
          />
        </FormControl> */}
      </div>
      <TextEditField fieldName='Image link' size='small' rows={1} />
      <TextEditField fieldName='Alt Text' size='small' rows={1} />
      <DropdownWithCaptionField fieldName='Option select' menu={menu} />
    </>
  )
}
