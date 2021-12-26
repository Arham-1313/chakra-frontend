import React from 'react'
import Button from '@mui/material/Button'
import { CLIENT_ID, REDIRECT_URI } from '../../utils/auth_cred'

function Login() {
    const redirect = () => {
        window.location.href =
            `https://stage.channeli.in/oauth/authorise?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`;
    };
    return (
        <div>
            <Button
                onClick={redirect}
                variant="outlined"
                color="secondary"
                disableElevation
            >
                Sign In with Omniport
            </Button>
        </div>
    )
}

export default Login;
