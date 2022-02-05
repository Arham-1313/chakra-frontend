import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

export const useStyles = makeStyles({
  menuEditorContainer: {
    display: 'flex',
    flexDirection: 'column',
    padding: '40px 50px',
    height: '100%'
  },
  menuTitle: {
    fontSize: '1.2rem',
    fontWeight: 'normal',
    marginBottom: '20px'
  },
  formControl: {
    width: '100%',
    marginBottom: '20px',
    background: colors.ns3,
    borderRadius: '4px',
    '& fieldset': {
      borderColor: `#EEEFF1 !important`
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
    },
    '& .MuiFormLabel-root': {
      fontFamily: 'Work Sans'
    }
  },

  // Menu Items
  menuItems: {
    padding: '30px',
    marginTop: '20px',
    marginBottom: '20px',
    borderRadius: '4px',
    backgroundColor: colors.white,
    borderRadius: '8px',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    },
    minHeight: '20rem',
    overflow: 'auto'
  },
  createNodeBox: {
    padding: '30px',
    borderRadius: '4px',
    marginTop: '20px',
    backgroundColor: colors.ns5,
    overflow: 'auto',
    display: 'flex',
    flexDirection: 'column'
  },
  textField: {
    marginBottom: '20px',
    '& .MuiFormLabel-root': {
      fontFamily: 'Work Sans'
    },
    '& fieldset': {
      borderColor: `${colors.ns5} !important`
    },
    '& .MuiBox-root': {
      width: '100%'
    },
    '& .MuiInputLabel-outlined.MuiInputLabel-shrink': {
      transform: 'translate(11px, 2px) scale(0.75) !important'
    },
    '& .MuiSelect-outlined.MuiSelect-outlined': {
      transform: 'translate(0px, 5px)'
    },
    '& .MuiFilledInput-underline:before': {
      borderBottom: 'none'
    },
    '& .MuiFilledInput-underline:after': {
      borderBottom: 'none'
    }
  },
  editField: {
    '& .MuiFormControl-root': {
      width: '100%'
    },
    '& .MuiOutlinedInput-input': {
      padding: '3px'
    },
    '& .MuiBox-root': {
      width: '100%'
    },
    '& fieldset': {
      borderColor: `${colors.ns5} !important`
    }
  }
})
