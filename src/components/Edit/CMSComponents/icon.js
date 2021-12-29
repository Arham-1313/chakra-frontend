import * as React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { Typography } from '@mui/material'
import useStyles from './CMSComponent.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { DropdownWithCaptionField } from './editFormFields'
import { SaveButtonGroup } from './saveButtonGroup'

export const iconList = [
  { value: 'search', label: 'search', key: 'search' },
  { value: 'dropdown', label: 'dropdown', key: 'dropdown' },
  { value: 'carouselright', label: 'carouselright', key: 'carouselright' },
  { value: 'carouselleft', label: 'carouselleft', key: 'carouselleft' },
  { value: 'arrow', label: 'arrow', key: 'arrow' },
  { value: 'hospital', label: 'hospital', key: 'hospital' },
  { value: 'heart', label: 'heart', key: 'heart' },
  { value: 'phone', label: 'phone', key: 'phone' },
  { value: 'email', label: 'email', key: 'email' },
  { value: 'contact', label: 'contact', key: 'contact' },
  { value: 'compass', label: 'compass', key: 'compass' },
  { value: 'download', label: 'download', key: 'download' },
  { value: 'microphone', label: 'microphone', key: 'microphone' },
  { value: 'sort', label: 'sort', key: 'sort' },
  { value: 'wellness', label: 'wellness', key: 'wellness' },
  { value: 'share', label: 'share', key: 'share' },
  {
    value: 'homepage_hygiene',
    label: 'homepage_hygiene',
    key: 'homepage_hygiene'
  },
  { value: 'arrow_dark', label: 'arrow_dark', key: 'arrow_dark' },
  {
    value: 'bullet_point_dark',
    label: 'bullet_point_dark',
    key: 'bullet_point_dark'
  },
  {
    value: 'departments_dark',
    label: 'departments_dark',
    key: 'departments_dark'
  },
  {
    value: 'stats_students_dark',
    label: 'stats_students_dark',
    key: 'stats_students_dark'
  },
  {
    value: 'stats_faculty_dark',
    label: 'stats_faculty_dark',
    key: 'stats_faculty_dark'
  },
  { value: 'centres_dark', label: 'centres_dark', key: 'centres_dark' },
  { value: 'contact_dark', label: 'contact_dark', key: 'contact_dark' },
  {
    value: 'filter_list_dark',
    label: 'filter_list_dark',
    key: 'filter_list_dark'
  },
  { value: 'schools_dark', label: 'schools_dark', key: 'schools_dark' },
  {
    value: 'stats_staff_dark',
    label: 'stats_staff_dark',
    key: 'stats_staff_dark'
  },
  {
    value: 'stats_patents_dark',
    label: 'stats_patents_dark',
    key: 'stats_patents_dark'
  },
  { value: 'for_students', label: 'for_students', key: 'for_students' },
  {
    value: 'for_students_hover',
    label: 'for_students_hover',
    key: 'for_students_hover'
  },
  { value: 'for_faculty', label: 'for_faculty', key: 'for_faculty' },
  {
    value: 'for_faculty_hover',
    label: 'for_faculty_hover',
    key: 'for_faculty_hover'
  },
  { value: 'for_visitors', label: 'for_visitors', key: 'for_visitors' },
  {
    value: 'for_visitors_hover',
    label: 'for_visitors_hover',
    key: 'for_visitors_hover'
  },
  {
    value: 'floating_button',
    label: 'floating_button',
    key: 'floating_button'
  },
  {
    value: 'floating_button_hover',
    label: 'floating_button_hover',
    key: 'floating_button_hover'
  },
  { value: 'committee', label: 'committee', key: 'committee' },
  { value: 'google_icon_1', label: 'google_icon_1', key: 'google_icon_1' },
  { value: 'location', label: 'location', key: 'location' },
  { value: 'facebook_logo', label: 'facebook_logo', key: 'facebook_logo' },
  { value: 'twitter_logo', label: 'twitter_logo', key: 'twitter_logo' },
  { value: 'linkedin_logo', label: 'linkedin_logo', key: 'linkedin_logo' },
  { value: 'youtube_logo', label: 'youtube_logo', key: 'youtube_logo' },
  { value: 'instagram_logo', label: 'instagram_logo', key: 'instagram_logo' },
  { value: 'web_logo', label: 'web_logo', key: 'web_logo' },
  { value: 'mail_contact', label: 'mail_contact', key: 'mail_contact' },
  { value: 'phone_contact', label: 'phone_contact', key: 'phone_contact' },
  { value: 'research', label: 'research', key: 'research' },
  { value: 'right_arrow', label: 'right_arrow', key: 'right_arrow' },
  {
    value: 'right_arrow_inverted',
    label: 'right_arrow_inverted',
    key: 'right_arrow_inverted'
  },
  {
    value: 'downward_polygon',
    label: 'downward_polygon',
    key: 'downward_polygon'
  }
]

export function IconEditForm (props) {
  const [data, setData] = React.useState({})
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  const dispatch = useDispatch()
  React.useEffect(() => {
    console.log(props.data)
    setData({
      ...props.data
    })
  }, [])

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
            Icon:
          </Typography>
          <Typography
            variant='subtitle2'
            sx={typographyLight}
            style={{ display: 'block' }}
          >
            Allows you to insert icons
          </Typography>
        </div>
      </div>
      {data['data-icon'] && (
        <DropdownWithCaptionField
          name='data-icon'
          onChange={onChange}
          fieldName='Option select'
          menu={iconList}
          value={data['data-icon']}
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
