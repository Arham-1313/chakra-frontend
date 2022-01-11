import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  permissionContainer: {
    display: 'flex',
    flexDirection: 'column',
    padding: '40px 50px',
    height: '100%'
  },
  searchField: {
    background: colors.white,
    '& fieldset': {
      borderColor: `${colors.white} !important`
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
    background: '#B8C4D6',
    borderRadius: '4px',
    '& fieldset': {
      borderColor: '#B8C4D6 !important'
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
    background: '#EAEFF4',
    '& fieldset': {
      borderColor: '#EAEFF4 !important'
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
  }
})

export default useStyles
