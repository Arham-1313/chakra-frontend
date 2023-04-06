/* eslint-disable @next/next/link-passhref */
import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Snackbar,
  Grid,
  InputLabel,
  Tooltip,
} from "@material-ui/core";
import { useStyles } from "../index.module.css";

import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import LiveHelpIcon from "@material-ui/icons/LiveHelp";

import Link from "next/link";

import FormControl from "@material-ui/core/FormControl";
import EditIcon from "../../../../public/assets/icons/edit.svg";
import DeleteIcon from "../../../../public/assets/icons/delete.svg";
import SaveIcon from "@material-ui/icons/Save";
import {
  deleteShorturl,
  updateShorturl,
} from "../../../../redux/actions/Confman/shorturlsManagement";
import { useDispatch, useSelector } from "react-redux";
import { getShortURLS } from "../../../../redux/actions/Manage";
import ConfirmModal from "../../Filemanager/ConfirmModal";
import { useToast } from "../../../hooks/toastProvider";

const APPROVAL_STATUS = "app";
const DELETE_SHORTURL_SUCCESS = 204;
const UPDATE_SHORTURL_SUCCESS = 200;

const URLItems = (props) => {
  const element = props.item;
  const classes = useStyles();
  const [isDelete, setIsDelete] = React.useState(false);
  const dispatch = useDispatch();
  const { generateToast } = useToast();

  const [editItem, setEditItem] = useState(false);
  const [editedValue, setEditedValue] = useState(element.shorturl);
  const [disabled, setDisabled] = useState(false);

  const handleEdit = () => {
    setEditItem(true);
  };

  useEffect(() => {
    setEditedValue(element.shorturl);
  }, [props]);

  const showToast = (res) => {
    switch (res.status) {
      case DELETE_SHORTURL_SUCCESS:
        generateToast("success", "Short Url Deleted");
        break;
      case UPDATE_SHORTURL_SUCCESS:
        generateToast("success", "URL updated successfully");
        break;
      default:
        if (res.data.shorturl === undefined || res.data.shorturl === "") {
          generateToast("error", "Request failed");
        } else {
          generateToast("error", res.data.shorturl);
        }
        break;
    }
  };

  const handleDelete = () => {
    setDisabled(true);
    dispatch(
      deleteShorturl(element.id, (res) => {
        showToast(res);
        if (res.status === DELETE_SHORTURL_SUCCESS && props.pid != null) {
          dispatch(getShortURLS(props.pid));
        }
        setDisabled(false);
      })
    );
    setIsDelete(false);
  };

  const handleSave = () => {
    const data = {
      shorturl: editedValue,
    };
    dispatch(
      updateShorturl(element.id, data, (res) => {
        showToast(res);
        if (res.status === UPDATE_SHORTURL_SUCCESS && props.pid != null) {
          dispatch(getShortURLS(props.pid));
        } else {
          setEditedValue(element.shorturl);
        }
        setEditItem(false);
      })
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid item>
        {element.approval_status === APPROVAL_STATUS ? (
          <ExitToAppIcon color="action" />
        ) : (
          <LiveHelpIcon color="action" />
        )}
      </Grid>
      {editItem === false || editItem === null ? (
        <Grid item xs={4}>
          <Link href={element.url} key={element.id}>
            <a target={"_blank"}>
              <Tooltip title={element.url} placement="bottom-start" arrow>
                <Typography
                  className={classes.multiLineEllipsis}
                  display={"inline"}
                >
                  {element.url}
                </Typography>
              </Tooltip>
            </a>
          </Link>
        </Grid>
      ) : (
        <Grid item xs={4}>
          <FormControl
            variant="outlined"
            className={classes.inputFieldContainer}
            size="small"
            style={{ width: "70%" }}
          >
            <TextField
              className={classes.inputField}
              id="outlined-basic"
              variant="outlined"
              value={editedValue}
              onChange={(e) => setEditedValue(e.target.value)}
            />
          </FormControl>
        </Grid>
      )}
      <Grid item xs={5}>
        <Tooltip
          title={element.rejection_reason}
          placement="bottom-start"
          arrow
        >
          <Typography className={classes.multiLineEllipsis}>
            {element.rejection_reason}
          </Typography>
        </Tooltip>
      </Grid>
      <Grid item xs={1}>
        <Grid container spacing={1}>
          <Grid item>
            {editItem ? (
              <SaveIcon style={{ cursor: "pointer" }} onClick={handleSave} />
            ) : (
              <EditIcon style={{ cursor: "pointer" }} onClick={handleEdit} />
            )}
          </Grid>
          <Grid item>
            <DeleteIcon
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                setIsDelete(true);
              }}
            />
            {isDelete && (
              <ConfirmModal
                show={isDelete}
                isDisabled={disabled}
                handleClose={() => {
                  setIsDelete(false);
                }}
                handleSubmit={handleDelete}
                item={"shorturl " + element.shorturl}
                itemList={""}
              />
            )}
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default URLItems;
