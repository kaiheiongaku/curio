import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { GoogleLogin } from 'react-google-login';

import axios from 'axios';

const Login = (props) => {
  const [loginError, setLoginError] = useState(false)

  function loginSuccess(d) {
    // Log into backend with the ID token as credentials:
    async function complete_auth() {
      var formData = new formData();
      formData.set('id_token', d.tokenObj.id_token);
      try {
        await axios.post('/me', formData);
        props.setAuthRequired(false)
      } catch(e) {
          setLoginError(true)
      }
    }
    complete_auth();
  }
  function loginFailure(d) {
    setLoginError(true);
  }

  //Redirect if authentication is done:
  if(!props.authRequired) {
    return <Navigate to="/dashboard" />
  }

  return (
    <section className="Login">
      <GoogleLogin
        clientId="424777878740-2d3ejg8kr0jni4ufbdepfjkrvb15dhh0.apps.googleusercontent.com"
        buttonText="Log In With Google"
        onSuccess={loginSuccess}
        onFailure={loginFailure}
        cookiePolicy={"single_host_origin"}
        redirectURI="postmessage"
        scope="openId"
      />
      </section>

  )
  
}

export default Login;