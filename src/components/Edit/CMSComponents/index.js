import * as React from 'react'
import {
  Box,
  Divider,
  Typography,
  TextField,
  Button,
  MenuItem,
  FormControl,
  FormGroup,
  InputLabel,
  NativeSelect
} from '@mui/material'
import ContainerIcon, { containers } from '../containers'
import useStyles, { header } from './CMSComponent.module.css'
import { button, buttonGroup } from '../../../../styles/button.module.css'
import {
  typographyLight,
  typographyDark
} from '../../../../styles/typography.module.css'
import { colors } from '../../../../styles/colors.module.css'

function TextEditField (props) {
  return (
    <FormControl
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'left',
        alignItems: 'flex-start',
        width: '400px',
        margin: '10px'
      }}
    >
      <Typography
        sx={typographyLight}
        style={{ marginRight: '23px', fontSize: '18px', fontWeight: '400' }}
      >
        {props.fieldName}:
      </Typography>
      <TextField
        variant='outlined'
        size={props.size}
        multiline
        rows={props.rows}
      />
    </FormControl>
  )
}

// Pass the onChange functions through props to reuse these components everytime
function DropdownField (props) {
  const [option, setOption] = React.useState()

  const handleChange = event => {
    setOption(event.target.value)
  }
  return (
    <FormControl
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'left',
        alignItems: 'flex-start',
        margin: '10px'
      }}
    >
      <Typography
        sx={typographyLight}
        style={{ marginRight: '23px', fontSize: '18px', fontWeight: '400' }}
      >
        {' '}
        {props.fieldName}:
      </Typography>
      <div>
        <TextField
          id='outlined-select-currency'
          select
          label='Component'
          value={option}
          onChange={handleChange}
          fullWidth
          size='normal'
          sx={{ width: '15rem' }}
        >
          {props.menu.map(option => (
            <MenuItem key={option.key} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </div>
    </FormControl>
  )
}

const menu = [
  { value: '10', key: 'First Item', label: 'Label 1' },
  { value: '20', key: 'Second Item', label: 'Label 2' },
  { value: '30', key: 'Third Item', label: 'Label 3' },
  { value: '40', key: 'Fourth Item', label: 'Label 4' }
]

export default function EditForm () {
  const containerType = 'halfWidthContainer' // Will come from props
  const classes = useStyles()
  const [tabType, setTabType] = React.useState('p')

  const handleTabChange = event => {
    setTabType(event.target.value)
  }

  return (
    <div>
      <Box fullWidth className={classes.editBox}>
        <Box component='span' sx={header}>
          <span>
            <Typography variant='subtitle1' sx={typographyLight}>
              Section Type:
            </Typography>
            <Typography sx={typographyDark}>
              {containers[containerType]}
            </Typography>
          </span>
          <ContainerIcon container={containerType} />
        </Box>
        <Divider
          sx={{ borderBottomColor: colors.ns6, borderBottomWidth: '1px' }}
          variant='inset'
        />
        <FormGroup>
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
              <TextField
                className={classes.typeSelect}
                id='outlined-select-currency'
                select
                label='Type'
                value={tabType}
                onChange={handleTabChange}
                fullWidth
                size='small'
              >
                <MenuItem value='p'>Primary Tab</MenuItem>
                <MenuItem value='s'>Secondary Tab</MenuItem>
              </TextField>
            </FormControl>
          </div>
          <TextEditField fieldName='Tab title' size='small' rows={1} />
          <TextEditField fieldName='Tab title' size='large' rows={2} />
          <DropdownField fieldName='Option select' menu={menu} />
          <Box sx={buttonGroup}>
            <Button variant='outlined' sx={button}>
              Button 1
            </Button>
            <Button variant='contained' sx={button}>
              Button 2
            </Button>
          </Box>
        </FormGroup>
      </Box>
    </div>
  )
}
