import { makeStyles } from '@material-ui/core/styles'

export const useStyles = makeStyles({
  fileCard: {
    width: '85px',
    marginLeft: '3rem',
    marginRight: '3rem',
    padding: '1em',
    height: 'max-content',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  fileIcon: {
    margin: 'auto',
    position: 'relative',
    height: '123px',
    display: 'flex',
    flexDirection: 'column'
  },
  fileName: {
    display: 'flex',
    justifyContent: 'center',
    textAlign: 'center',
    flex: 1
  },
  fileInactive: {
    opacity: 0.8,
    padding: '2px',
    boxSizing: 'content-box'
  },
  fileActive: {
    opacity: 1,
    border: '3px solid #e0e0e0',
    borderRadius: '5px',
    backgroundColor: '#eaeaea',
    padding: '2px',
    boxSizing: 'content-box'
  }
})
