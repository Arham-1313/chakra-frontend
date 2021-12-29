import * as React from 'react'
import useStyles from '../CMSComponent.module.css'
import { Typography } from '@mui/material'

import {
  typographyLight,
  typographyDark
} from '../../../../../styles/typography.module.css'
import { TextEditField, DropdownWithCaptionField } from '../editFormFields'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from '../saveButtonGroup'
import { iconList } from '../icon'

export function IconCardEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)
  const [icon, setIcon] = useState(props.data.children[0])
  const [desc, setDesc] = useState(props.data.children[1])
  const onChangeIcon = e => {
    setIcon({
      ...icon,
      'data-icon': e.target.value
    })
  }
  const onChangeDesc = e => {
    setDesc({
      ...desc,
      innerText: e.target.value
    })
  }

  useEffect(() => {
    setData({
      ...data,
      children: [icon, desc]
    })
  }, [icon, desc])

  useEffect(() => {
    setData({
      ...props.data
    })
    setIcon({
      ...props.data.children[0]
    })
    setDesc({
      ...props.data.children[1]
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <Typography
          variant='subtitle1'
          sx={typographyDark}
          style={{ display: 'block' }}
        >
          Icon Card:
        </Typography>
        <Typography
          variant='subtitle2'
          sx={typographyLight}
          style={{ display: 'block' }}
          label='innerText'
        >
          Allows you to icons with description
        </Typography>
      </div>
      {icon['data-icon'] && (
        <DropdownWithCaptionField
          fieldName='Select Icon'
          menu={iconList}
          name='label'
          label='Label'
          onChange={onChangeIcon}
          value={icon['data-icon']}
        />
      )}

      <TextEditField
        fieldName='Description'
        size='small'
        rows={1}
        name='desc'
        value={desc.innerText}
        onChange={onChangeDesc}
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
