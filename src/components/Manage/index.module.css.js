import { makeStyles } from '@material-ui/core/styles';
import { colors } from '../../../styles/colors.module.css';

export const useStyles = makeStyles({
  manageContainer: {},
  headerFlex: {
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans',
    },
    marginBottom: '40px',
    width: '100%',
  },
  headerButton: {
    color: colors.logout,
    fontFamily: 'Work Sans',
    border: `2px solid ${colors.logout}`,
    borderRadius: '2px',
    textTransform: 'capitalize',
    '&:hover': {
      border: `2px solid ${colors.logout}`,
    },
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
    color: colors.ns9,
  },
  subHeadingText: {
    marginTop: '2.8rem !important',
    fontFamily: 'Work Sans, sans-serif',
    fontSize: '1rem',
    fontStyle: 'normal',
    lineHeight: '0.082rem',
    letterSpacing: '0rem',
    textAlign: 'left',
    color: colors.ns9,
  },
  headingClosebutton: {
    justifyContent: 'space-between',
  },
  addpageContainer: {
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bgColormodal,
  },
  addpageForm: {
    width: '50rem',
    height: '28.2rem',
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
    justifyContent: 'space-evenly',
  },
  formFields: {
    height: '15rem',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  textfieldControl: {
    width: '100%',
  },
  textfieldInput: {
    marginTop: '0.75rem',
    backgroundColor: colors.formFieldbgColor,
  },
  textfieldLabel: {
    marginLeft: '-0.75rem',
    fontFamily: 'Work Sans, sans-serif',
    fontSize: '1.2rem',
    color: colors.ns7,
  },
  headerIcon: {
    position: 'relative',
    left: '-10px',
    top: '2px',
    transform: 'scale(0.9)',
    cursor: 'pointer',
  },
  gridItemContainer: {
    padding: '20px',
    marginBottom: '20px',
    backgroundColor: colors.white,
    borderRadius: '8px',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans',
    },
  },
  gridItemHeading: {
    color: colors.gridItemHeadingColor,
    marginBottom: '10px',
    fontSize: '15.29px',
  },
  activityContainer: {
    height: '15rem',
    overflowY: 'scroll',
    overflowX: 'hidden',
  },
  filemanagerContainer: {
    height: '20rem',
    overflowY: 'scroll',
    overflowX: 'hidden',
  },
  pageAccessContainer: {
    height: '12rem',
    overflowY: 'scroll',
    overflowX: 'hidden',
  },
  gridItem: {
    marginBottom: '10px',
  },
  inputFieldContainer: {
    '& .MuiInputBase-input': {
      padding: '5px',
      fontSize: '0.875rem',
    },
    '&:hover': {
      border: '0px',
    },
  },
  inputFieldTitle: {
    color: colors.ns7,
    fontSize: '0.875rem',
    '&:hover': {
      cursor: 'pointer',
    },
  },
  inputField: {
    marginBottom: '10px',
    background: 'rgba(163, 194, 255, 0.08)',
    border: '1px solid rgba(122, 156, 224, 0.2)',
    borderRadius: '4px',
  },
  statusInfo: {
    textAlign: 'center',
    fontSize: '0.8rem',
    borderRadius: '4px',
    padding: '1px 5px',
    width: '80px',
  },
  analyticsTitle: {
    fontSize: '3rem',
    color: colors.ns6,
    textAlign: 'center',
  },
  analyticsContent: {
    fontSize: '0.875rem',
    color: colors.ns9,
    textAlign: 'center',
  },
  multiLineEllipsis: {
    color: colors.ns7,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    wordBreak:'break-all',
    display: '-webkit-box',
    '-webkit-line-clamp': 1,
    '-webkit-box-orient': 'vertical',
  },
  noWrapBox:{
    flexWrap:'nowrap',
  },
  buttonGroupBox:{
    justifyContent:'flex-end'
  },
  centerContent:{
    justifyContent:"space-between",
  },
  tooltipTitle:{
    fontSize:"2rem"
  },
  urlItemsContainer:{
    marginTop:"1rem",
    margin:"0rem 0.2rem",
    padding:"0rem 0.2rem",
    maxHeight:"10rem",
    overflowY:"auto",
    overflowX:"hidden"
  }
});
