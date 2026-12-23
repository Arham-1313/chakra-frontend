import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

export const useStyles = makeStyles({
  accordion: {
    boxShadow: 'none',
    '&:before': {
      display: 'none'
    },
    background: colors.ns2
  },
  root: {
    paddingLeft: '20px',
    overflow: 'hidden auto',
    flexGrow: '1'
  },
  accordionSummary: {
    flexDirection: 'row-reverse'
  },
  accordionDetails: {
    display: 'flex',
    flexDirection: 'column',
    paddingTop: '0px'
  },
  accordionContainer: {
    display: 'flex',
    flexDirection: 'column'
  },
  addBtn : {
    color : '#fff !important',
    backgroundColor: '#91A1B7 !important',
    boxShadow: 'none !important',
    borderRadius: '2px !important',
    textTransform: 'none !important',
    textAlign: 'center',
    margin: '4px',
    paddingLeft: '20px',
    paddingRight: '20px',
    fontSize: '0.9rem',
    fontWeight: 'normal !important',
    fontFamily: 'Work Sans , sans-serif',
    '&.MuiButton-contained': {
      color: colors.buttonText,
      backgroundColor: colors.ns9,
      '&:hover': {
        backgroundColor: colors.ns9,
        color: colors.buttonText
      }
    }
  },
  homeContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    fontFamily: 'Work Sans',
    background: colors.ns2,
    flexDirection: 'column',
    height: '100%',
    padding: '40px 50px',
    justifyContent: 'flex-start',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    },
    '& .MuiAccordionSummary-content': {
      margin: '0px'
    },
    '& .MuiAccordion-root': {
      margin: '0px'
    },
    '& .MuiIconButton-root': {
      marginRight: '5px'
    },
    '& .MuiAccordionSummary-root': {
      position: 'relative',
      left: '-20px'
    }
  },
  headerFlex: {
    margin: '30px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  pageFlex: {
    margin: '10px',
    paddingLeft: '5px'
  },
  statusInfo: {
    fontSize: '0.8rem',
    borderRadius: '4px',
    padding: '1px 5px',
    width: '80px',
    textAlign: 'center',
    textTransform: 'capitalize'
  },
  // Read by screen readers, not shown.
  visuallyHidden: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    whiteSpace: 'nowrap'
  },
  // Keeps the icon at the top of the row, where it was before it was a button.
  copyLink: {
    alignSelf: 'flex-start'
  },
  iconFlex: {
    width: '180px',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row'
  },
  // Dialog Styling
  addpageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  headingClosebutton: {
    justifyContent: 'space-between'
  },
  addpageForm: {
    width: '50rem',
    height: '20rem',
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
    height: '22.5rem',
    flexDirection: 'column',
    justifyContent: 'space-evenly'
  },
  headingText: {
    // The browser's spacing for a paragraph, which these headings used to be.
    margin: '1.5rem 0',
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
  selectedValues: {
    borderRadius: '0.25rem',
    backgroundColor: colors.ns5,
    height: '1.25rem',
    margin: 2
  },
  boxformultiselect: {
    marginTop: '0.25rem',
    flexWrap: 'wrap'
  },
  paperMenu:{
    '&.MuiPaper-root': {
      position: 'relative !important',
      zIndex: '1000 !important'
    }
  }
})
