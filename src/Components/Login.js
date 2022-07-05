import React, { useState } from 'react';
import { Redirect } from 'react-router-dom';
import { GoogleLogin } from 'react-google-login';

const Login = () => {
  const [loginError, setLoginError] = useState(false)

  function loginSuccess(d) {
    // Log into backend with the ID token as credentials:
    async function complete_auth() {
      var formData = new formData();
      formData.set('id_token', d.tokenObj.id_token);
      try {
        await 
      }
    }
  }
  
}

export default Login;