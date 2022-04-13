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
  setNodeData,
} from '../../../../redux/actions/Home'
import { useRouter } from 'next/router'
import Link from 'next/link'

function Sidebar() {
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
            <Link href='/permissions/grant' shallow>
              <a>
                <ListItem
                  key={folders.length + 1}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Grant Permission',
                  })}
                >
                  <ListItemText
                    key={folders.length + 2}
                    primary={'Grant Permission'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Grant Permission',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Link href='/permissions/manage' shallow>
              <a>
                <ListItem
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Manage Permission',
                  })}
                >
                  <ListItemText
                    primary={'Manage Permission'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Manage Permission  ',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && loginStore.user.is_josh_user && (
          <>
            <Link href={'/fman/'} shallow>
              <a>
                <ListItem
                  key={folders.length + 3}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Filemanager',
                  })}
                >
                  <ListItemText
                    key={folders.length + 2}
                    primary={'Filemanager'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Filemanager',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && (
          <>
            <Link href={'/menu/'} shallow>
              <a>
                <ListItem
                  key={folders.length + 5}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]: homeStore.activeNode === 'MenuEditor',
                  })}
                >
                  <ListItemText
                    key={folders.length + 6}
                    primary={'MenuEditor'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'MenuEditor',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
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
                  homeStore.activeNode === opt.id,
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
                    homeStore.activeNode === opt.id,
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
