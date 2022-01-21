import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

const useStyles = makeStyles({
  permissionContainer: {
    display: 'flex',
    flexDirection: 'column',
    padding: '40px 50px',
    height: '100%'
  },
  gridItemContainer: {
    padding: '20px',
    marginTop: '20px',
    marginBottom: '20px',
    backgroundColor: colors.ns3,
    borderRadius: '8px',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    }
  },
  gridItemHeading: {
    marginBottom: '10px'
  },
  pageAccessContainer: {
    height: '20rem',
    overflowY: 'scroll',
    overflowX: 'hidden'
  },
  searchField: {
    background: colors.white,
    '& fieldset': {
      borderColor: `${colors.white} !important`
    },
    height: '56px',
    borderRadius: '4px',
    '& .MuiChip-root': {
      transform: 'translate(0px, 6px)',
      backgroundColor: colors.ns3
    },
    '& .MuiInputLabel-shrink': {
      transform: 'translate(12px, 0px) scale(0.75) !important'
    }
  },
  fieldBox: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '20px'
  },
  fieldIcon: {
    marginLeft: '20px',
    marginRight: '10px'
  },
  formControl: {
    width: '100%'
  },
  dropDown: {
    background: colors.dropdownColor,
    borderRadius: '4px',
    '& fieldset': {
      borderColor: `${colors.dropdownColor} !important`
    },
    '& .MuiBox-root': {
      width: '100%'
    },
    '& .MuiInputLabel-outlined.MuiInputLabel-shrink': {
      transform: 'translate(14px, 10px) scale(0.75) !important'
    },
    '& .MuiSelect-outlined.MuiSelect-outlined': {
      transform: 'translate(0px, 5px)'
    },
    '& .MuiSelect-select': {
      '&:focus': {
        backgroundColor: 'transparent'
      }
    }
  },
  select: {
    background: colors.ns3,
    '& fieldset': {
      borderColor: `${colors.ns3} !important`
    }
  },
  multipleSelect: {
    '& .MuiFormLabel-root': {
      transform: 'translate(0px, 17px)'
    },
    '& .MuiInputLabel-shrink': {
      transform: 'translate(0px, 6px) scale(0.75) !important'
    },
    '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
      borderColor: 'transparent !important'
    },
    '& .MuiInput-underline:after': {
      borderColor: 'transparent'
    }
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap'
  },
  chip: {
    background: colors.white,
    borderRadius: '4px',
    margin: '5px',
    height: '24px'
  },

  // Manage Permissions
  viewPermission: {
    marginTop: '40px',
    backgroundColor: colors.ns3,
    borderRadius: '4px',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    },
    '& .MuiIconButton-root': {
      marginRight: '5px'
    }
  },
  accordion: {
    boxShadow: 'none',
    '&:before': {
      display: 'none'
    },
    background: colors.ns3
  },
  accordionSummary: {
    flexDirection: 'row-reverse'
  },
  accordionDetails: {
    display: 'flex',
    flexDirection: 'column',
    paddingTop: '0px'
  },
  userDetail: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '10px',
    color: colors.componentPaletteTextColor,
    paddingLeft: '30px'
  },

  // Tabs
  appbar: {
    marginBottom: '20px',
    backgroundColor: colors.formFieldbgColor,
    color: colors.componentPaletteTextColor,
    textTransform: 'capitalize',
    borderBottom: '2px solid #B8C9D9'
  },
  tabs: {
    '& .MuiTab-wrapper': {
      fontFamily: 'Work Sans'
    },
    '& .MuiTab-root': {
      fontSize: '1rem',
      textTransform: 'capitalize'
    },
    '& .MuiTabs-indicator': {
      backgroundColor: colors.componentPaletteTextColor
    }
  }
})

export default useStyles
