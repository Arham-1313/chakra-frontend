import { makeStyles } from '@material-ui/core/styles'

export const useStyles = makeStyles({
  fileCard: {
    width: '95px',
    margin: '1.5rem',
    marginLeft: '3rem',
    marginRight: '3rem',
    height: 'max-content',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  fileIcon: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems:'center'
  },
  fileName: {
    display: 'flex',
    justifyContent: 'center',
    textAlign: 'center',
    flex: 1
  },
  fileInactive: {
    opacity: 0.8,
    // margin: '7px',
    boxSizing: 'content-box'
  },
  fileActive: {
    opacity: 1,
    borderRadius: '5px',
    backgroundColor: '#eaeaea',
    // margin: '7px',
    boxSizing: 'content-box'
  }
})
