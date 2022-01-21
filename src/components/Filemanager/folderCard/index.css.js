import { makeStyles } from '@material-ui/core/styles'

export const useStyles = makeStyles({
  folderCard: {
    width: '85px',
    marginLeft: '3rem',
    marginRight: '3rem',
    padding: '1em',
    height: 'max-content',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  folderIcon: {
    width: 'max-content',
    margin: 'auto'
  },
  folderName: {
    width: 'max-content',
    margin: 'auto'
  },
  folderActive: {
    display: 'block',
    width: 'max-content',
    marginRight: 'auto',
    marginLeft: 'auto',
    padding: '2px',
    boxSizing: 'content-box',
    border: '3px solid #e0e0e0',
    backgroundColor: '#eaeaea',
    textAlign: 'center',
    position: 'relative'
  },
  folderInactive: {
    display: 'block',
    padding: '2px',
    boxSizing: 'content-box',
    width: 'max-content',
    marginRight: 'auto',
    marginLeft: 'auto',
    textAlign: 'center',
    position: 'relative'
  }
})
