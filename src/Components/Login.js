import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { GoogleLogin } from 'react-google-login';

import axios from 'axios';

const Login = ({authRequired, setAuthRequired, clientId}) => {
  // const [loginError, setLoginError] = useState(false)
  const [data, setData] = useState('')
  const [authenticated, setAuthenticated] = useState(false)

  const onSuccess = (res) => {
    console.log('[Login Success] currentUser:', res.profileObj);
    setAuthenticated(true)
  };

  const onFailure = (res) => {
    console.log('[Login failed] res:', res)
  };


  return (
    <section className="Login">
      <GoogleLogin
        clientId={clientId}
        buttonText="Log In With Google"
        onSuccess={onSuccess}
        onFailure={onFailure}
        cookiePolicy={"single_host_origin"}
        isSignedIn={true}
      />
      </section>

  )
  
}

export default Login;