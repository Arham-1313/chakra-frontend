import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import Divider from '@material-ui/core/Divider'
import React from 'react'
import sideStyles from './Sidebar.module.css'
import { useSelector, useDispatch } from 'react-redux'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import {
  getRootNodes,
  setActiveNode,
  setNodeData
} from '../../../../redux/actions/Home'
import { useRouter } from 'next/router'

function Sidebar () {
  const classes = sideStyles()
  const dispatch = useDispatch()
  const homeStore = useSelector(state => state.home)
  const loginStore = useSelector(state => state.login)

  const [folders, setFolders] = useState([])

  const router = useRouter()

  useEffect(() => {
    if (homeStore.rootNodes === null || homeStore.rootNodes === {}) {
      dispatch(
        getRootNodes(status => {
          // console.log(status)
        })
      )
    } else if (homeStore.rootNodes !== {}) {
      setFolders(homeStore.rootNodes)
    }
  }, [homeStore])

  return (
    <div className={classes.sideList}>
      <List>
        {loginStore.user && loginStore.user.is_chakra_admin && (
          <>
            <ListItem
              key={folders.length + 1}
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]:
                  homeStore.activeNode === 'Grant Permission'
              })}
              onClick={e => {
                router.push('/permissions/grant', undefined, { shallow: true })
              }}
            >
              <ListItemText
                key={folders.length + 2}
                primary={'Grant Permission'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'Grant Permission'
                })}
              />
            </ListItem>
            <ListItem
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]:
                  homeStore.activeNode === 'Manage Permission'
              })}
              onClick={e => {
                router.push('/permissions/manage', undefined, { shallow: true })
              }}
            >
              <ListItemText
                primary={'Manage Permission'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'Manage Permission  '
                })}
              />
            </ListItem>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && loginStore.user.is_josh_user && (
          <>
            <ListItem
              key={folders.length + 3}
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]: homeStore.activeNode === 'Filemanager'
              })}
              onClick={e => {
                router.push('/fman/', undefined, { shallow: true })
              }}
            >
              <ListItemText
                key={folders.length + 2}
                primary={'Filemanager'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'Filemanager'
                })}
              />
            </ListItem>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && (
          <>
            <ListItem
              key={folders.length + 5}
              button
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]: homeStore.activeNode === 'MenuEditor'
              })}
              onClick={e => {
                router.push('/menu/', undefined, { shallow: true })
              }}
            >
              <ListItemText
                key={folders.length + 6}
                primary={'MenuEditor'}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    homeStore.activeNode === 'MenuEditor'
                })}
              />
            </ListItem>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {folders.map((opt, index) => {
          return (
            <ListItem
              button
              key={index}
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]:
                  window.location.pathname === '/home/' &&
                  homeStore.activeNode === opt.id
              })}
              onClick={e => {
                dispatch(
                  setActiveNode(opt.id, status => {
                    if (status === 200) {
                      dispatch(setNodeData(opt.id, () => {}))
                    }
                  })
                )
                window.location.pathname !== '/home/' &&
                  router.push('/home', undefined, { shallow: true })
              }}
            >
              <ListItemText
                primary={opt.folder_name}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]:
                    window.location.pathname === '/home/' &&
                    homeStore.activeNode === opt.id
                })}
              />
            </ListItem>
          )
        })}
      </List>
    </div>
  )
}

export default Sidebar
