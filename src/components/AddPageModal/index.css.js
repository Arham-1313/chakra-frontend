import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

const useStyles = makeStyles({
  addpageContainer: {
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bgColormodal
  },
  headingClosebutton: {
    justifyContent: 'space-between'
  },
  addpageForm: {
    width: '50rem',
    height: '27.5rem',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    margin: 'auto',
    background: colors.white,
    boxShadow: '0rem 0.25rem 1.25rem 0rem #0000001f',
    borderRadius: '0.5rem',
    paddingLeft: '4rem',
    paddingRight: '4rem',
    paddingTop: '2.4rem',
    paddingBottom: '2.4rem',
    flexDirection: 'column',
    justifyContent: 'space-evenly'
  },
  formFields: {
    height: '20rem',
    flexDirection: 'column',
    justifyContent: 'space-evenly'
  },
  headingText: {
    fontFamily: 'Work Sans, sans-serif',
    fontSize: '1.5rem',
    fontStyle: 'normal',
    fontWeight: 500,
    lineHeight: '0.082rem',
    letterSpacing: '0rem',
    textAlign: 'left',
    color: colors.ns9
  },
  specialParentNode: {
    justifyContent: 'space-between'
  },
  specialnode: {
    minWidth: '40%',
    borderRadius: '0.25rem',
    backgroundColor: colors.formFieldbgColor
  },
  selectfield: {
    border: 'none',
    backgroundColor: colors.formFieldbgColor
  },
  selectfieldLabel: {
    fontFamily: '"Work Sans", sans-serif',
    fontSize: '1rem',
    marginLeft: '-0.25rem',
    color: colors.ns7
  },
  parentnode: {
    minWidth: '55%',
    borderRadius: '0.25rem',
    backgroundColor: colors.formFieldbgColor
  },
  textfieldControl: {
    width: '100%'
  },
  textfieldLabel: {
    marginLeft: '-0.75rem',
    fontFamily: 'Work Sans, sans-serif',
    fontSize: '1.2rem',
    color: colors.ns7
  },
  textfieldInput: {
    marginTop: '0.75rem',
    backgroundColor: colors.formFieldbgColor
  },
  templateAccess: {
    maxHeight: '2.5rem'
  },
  initialtemplate: {
    minWidth: '40%',
    borderRadius: '0.25rem'
  },
  accessfield: {
    minWidth: '55%',
    maxWidth: '59%',
    borderRadius: '0.25rem',
    backgroundColor: colors.formFieldbgColor
  },
  createButton: {
    '&.MuiButtonBase-root.MuiButton-root': {
      alignSelf: 'flex-start',
      color: colors.buttonText,
      backgroundColor: colors.ns9,
      fontFamily: 'Work Sans, sans-serif',
      border: 'none',
      borderRadius: '0.125rem',
      textAlign: 'center',
      height: '3rem',
      fontSize: '1rem',
      lineHeight: '1.5rem',
      letterSpacing: '0rem',
      width: '12.5rem',
      marginTop: '1rem'
    }
  },
  selectedValues: {
    borderRadius: '0.25rem',
    backgroundColor: colors.ns5,
    height: '1.25rem',
    margin: 2
  },
  boxformultiselect: {
    marginTop: '0.25rem',
    flexWrap: 'wrap'
  }
})
export default useStyles
