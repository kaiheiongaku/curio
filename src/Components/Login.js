import React, { useEffect, useState } from "react";
import jwt_decode from 'jwt-decode';
import { Navigate, NavLink } from 'react-router-dom';

const Login = () => {

  const [user, setUser] = useState('')

  console.log(user.name)
  console.log(user.email)
  console.log(user.hd)


  const handleCallbackResponse = (response) => {
    console.log("Encoded JWT ID token: " + response.credential);
    var userObject = jwt_decode(response.credential);
    console.log(userObject);
    setUser(userObject)
    document.getElementById('signInDiv').hidden = true;
  }

  useEffect(() => {
    /*global google*/
    google.accounts.id.initialize({
      client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
      callback: handleCallbackResponse
    });

    
    google.accounts.id.renderButton(
      document.getElementById('signInDiv'), 
      { 'theme': 'outline', 
      'size': 'large',
      'ux_mode': 'redirect',
      'redirect_uri': "http://localhost:3000/dashboard",
      'onSuccess': <NavLink to="/dashboard"/>
    }, 
    );
  }, []);
  
  return (
    <>
    <div id="signInDiv"></div> 
    </>
  )
}




export default Login;