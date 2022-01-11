import {
  Box,
  Chip,
  FormControl,
  Input,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@material-ui/core'
import React, { useState } from 'react'
import useStyles from './index.module.css'
import SearchIcon from '../../../../public/assets/icons/search.svg'
import GrantRoleIcon from '../../../../public/assets/icons/grantRole.svg'
import SpecialNodeIcon from '../../../../public/assets/icons/SpecialNode.svg'
import PageNodeIcon from '../../../../public/assets/icons/pageNode.svg'
import clsx from 'clsx'
import CloseIcon from '@material-ui/icons/Close'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'

const ROLES = ['Node Maintainer', 'Page Maintainer']

const SPECIAL_NODES = [
  'Institute',
  'Admissions',
  'Administration',
  'Academics',
  'Campus Life',
  'Departments',
  'Research',
  'Careers',
  'Placements',
  'Resources'
]

const PAGES = {
  Institute: ['About the Institute'],
  Admissions: ['UG Admissions', 'PG Admissions', 'PHD Admissions'],
  Administration: [
    'Overview',
    'Administrative Positions',
    'Organization',
    'Job Openings',
    'Deans Structure',
    'Resources'
  ],
  Academics: [
    'About',
    'Noticeboard',
    'Calendar',
    'Course Structure',
    'Fee Structure',
    'Programme List',
    'Quick Downloads',
    'Centres',
    'Resources for all'
  ],
  'Campus Life': [
    'Overview',
    'Hostel Life',
    'Guest House',
    'Student Groups',
    'Clubs',
    'Sports',
    'Student Governance',
    'Student Festivals',
    'Facilities',
    'Health and well being',
    'Freshers’ FAQ',
    'Map and Telephone Directory'
  ],
  Departments: [
    'About Us',
    'Announcements',
    'Academics',
    'People',
    'Activities',
    'Highlights',
    'Research',
    'Placement Stats',
    'Miscellaneous'
  ],
  Research: ['Departmental Research', 'Industrial Research'],
  Careers: [
    'Intern@IITR',
    'Faculty Positions',
    'Other job openings',
    'Recruitment Exam Archives',
    'FAQs'
  ],
  Placements: [
    'Overview',
    'Why recruit?',
    'Placement Anaylsis',
    'FAQs',
    'Contact Us'
  ],
  Resources: [
    'Administrative',
    'Academic',
    'Funds Transfer',
    'Initiatives and Foundations',
    'Internal Committees',
    'Miscellaneous',
    'Library',
    'Healthcare',
    'Services and Support',
    'Budding startups from IITR',
    'For alumni'
  ]
}

function UserPermissionManagement () {
  const classes = useStyles()

  const [grantRole, setGrantRole] = useState('')
  const [specialNode, setSpecialNode] = useState('')
  const [selectedPages, setSelectedPages] = useState([])

  const handleRoleChange = e => {
    setSelectedPages([])
    setSpecialNode('')
    setGrantRole(e.target.value)
  }

  const handleSpecialNodeChange = e => {
    setSelectedPages([])
    setSpecialNode(e.target.value)
  }

  const handlePageChange = e => {
    setSelectedPages(e.target.value)
  }

  const handleDeleteChip = (e, val) => {
    let updatedPages = selectedPages.filter(page => {
      return page !== val
    })
    setSelectedPages(updatedPages)
  }

  return (
    <Box className={classes.permissionContainer}>
      <Box className={classes.fieldBox}>
        <TextField
          id='outlined-start-adornment'
          className={clsx(classes.searchField)}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <SearchIcon />
              </InputAdornment>
            )
          }}
          fullWidth
          placeholder='Find a user across CMS'
          variant='outlined'
        />
      </Box>

      <Box className={clsx(classes.fieldBox, classes.dropDown)}>
        <span className={classes.fieldIcon}>
          <GrantRoleIcon />
        </span>
        <Box>
          <FormControl variant='outlined' className={classes.formControl}>
            <InputLabel id='demo-simple-select-outlined-label'>
              Grant Role
            </InputLabel>
            <Select
              labelId='demo-simple-select-outlined-label'
              id='demo-simple-select-outlined'
              value={grantRole}
              onChange={handleRoleChange}
              label='Grant Role'
            >
              {ROLES.map(role => {
                return <MenuItem value={role}>{role}</MenuItem>
              })}
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Box className={clsx(classes.fieldBox, classes.select, classes.dropDown)}>
        <span className={classes.fieldIcon}>
          <SpecialNodeIcon />
        </span>
        <Box>
          <FormControl variant='outlined' className={classes.formControl}>
            <InputLabel id='demo-simple-select-outlined-label'>
              Select a special node to give permission within:
            </InputLabel>
            <Select
              labelId='demo-simple-select-outlined-label'
              id='demo-simple-select-outlined'
              value={specialNode}
              onChange={handleSpecialNodeChange}
              label='Grant Role'
            >
              {SPECIAL_NODES.map(node => {
                return <MenuItem value={node}>{node}</MenuItem>
              })}
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Box
        className={clsx(
          classes.fieldBox,
          classes.multipleSelect,
          classes.dropDown
        )}
      >
        <span className={classes.fieldIcon} style={{ marginRight: '15px' }}>
          <PageNodeIcon />
        </span>
        <Box>
          <FormControl className={classes.formControl}>
            <InputLabel id='demo-mutiple-chip-label'>
              Select mutiple nodes to give permission within:
            </InputLabel>
            <Select
              labelId='demo-mutiple-chip-label'
              id='demo-mutiple-chip'
              multiple
              value={selectedPages}
              onChange={handlePageChange}
              input={<Input id='select-multiple-chip' />}
              renderValue={selected => (
                <div className={classes.chips}>
                  {selected.map(value => (
                    <Chip
                      key={value}
                      label={value}
                      className={classes.chip}
                      clickable
                      onDelete={e => handleDeleteChip(e, value)}
                      deleteIcon={
                        <CloseIcon
                          onMouseDown={event => event.stopPropagation()}
                        />
                      }
                    />
                  ))}
                </div>
              )}
            >
              {specialNode !== '' ? (
                PAGES[specialNode].map(name => (
                  <MenuItem key={name} value={name}>
                    {name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem key='' value=''></MenuItem>
              )}
            </Select>
          </FormControl>
        </Box>
      </Box>

      <StyledButtonGroup>
        <StyledButton variant='outlined'>Reset</StyledButton>
        <StyledButton variant='contained'>Give Access</StyledButton>
      </StyledButtonGroup>
    </Box>
  )
}

export default UserPermissionManagement
