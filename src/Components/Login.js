import React, { useEffect, useState } from "react";
import jwt_decode from 'jwt-decode';
import { Navigate, NavLink, Routes, Route } from 'react-router-dom';

//gql
import gql from 'graphql-tag';
import { useMutation } from '@apollo/react-components';

import ProtectedRoutes from './ProtectedRoutes.js';


const Login = () => {
  // const [createUser] = useMutation(CREATE_USER)
  const [user, setUser] = useState('')

  console.log(user.name)
  console.log(user.email)
  console.log(user.hd)

  const postUserInfo = () => {
    return fetch('https://megaphone-api.herokuapp.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify(user)
    })
    .then(response => console.log(response))
    .then(data => data)
    .catch(error => console.log(error))
  }
  
  const postCompanySite = (user) => {
    return fetch('https://serene-basin-18348.herokuapp.com/data', 
    {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(user)
      })
      .then(response => response.json())
      .then(data => console.log("what we get from posting", data))
      .catch(error => console.log(error))
  }
  
const handleCallbackResponse = async (response) => {
  console.log("Encoded JWT ID token: " + response.credential);
  var userObject = jwt_decode(response.credential);
  console.log("decoded user data", userObject.hd);
  postCompanySite(userObject)
  postUserInfo(userObject)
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
}, 

);
<Routes>
  <Route path="/redirect" element={ <Navigate replace to="/dashboard" /> } />
</Routes>
// createUser({ variables: {email: user.email}})

}, []);

  const handleSignOut = (e) => {
    setUser({})
    document.getElementById('signInDiv').hidden = false
  }

  
  return (
    <>
    <div id="signInDiv">
    </div> 
    <Routes>
      <Route path="/dashboard" element={ <ProtectedRoutes user={user} signOut={handleSignOut}/> }></Route>
    </Routes>

    </>
  )
}



export default Login;