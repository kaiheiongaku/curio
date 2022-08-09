import React, { useContext, useEffect, useState } from "react";
import jwt_decode from 'jwt-decode';
import { UserContext } from "./contexts/UserContext"
/*import { gql, useQuery, useMutation } from "@apollo/client";*/
import { Navigate, NavLink, Routes, Route, useParams } from 'react-router-dom';

import ProtectedRoutes from './ProtectedRoutes.js';


const Login = () => {
  const { handleCallbackResponse, handleSignOut } = useContext(UserContext);
  const user = useContext(UserContext);
  const email = user?.user?.email;

  /*const goToDash = () => {
    return <Navigate to="/dashboard"></Navigate>
  }*/

  const userCallback = response => {
    /*handleCallbackResponse(response);*/
    /*createUserMutation();*/
  };

  useEffect(() => {
    {
      /*global google*/
    }
    google.accounts.id.initialize({
      client_id:
        process.env.REACT_APP_GOOGLE_CLIENT_ID,
      callback: userCallback
    });

    google.accounts.id.renderButton(document.getElementById("signInDiv"), {
      theme: "outline",
      size: "large"
    });
  }, []);

/*const handleCallbackResponse = async (response) => {
  console.log("Encoded JWT ID token: " + response.credential);
  var userObject = jwt_decode(response.credential);
  console.log("decoded user data", userObject.hd);
  postCompanySite(userObject)
  postUserInfo(userObject)
  setUser(userObject)
  document.getElementById('signInDiv').hidden = true;
}*/



  /*useEffect(() => {
    /*global google*/
    /*google.accounts.id.initialize({
      client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
      callback: handleCallbackResponse
    });*/


/*google.accounts.id.renderButton(
  document.getElementById('signInDiv'),
  { 'theme': 'outline',
  'size': 'large',
  'ux_mode': 'redirect',
  'redirect_uri': "http://localhost:3000/dashboard",
  'onSuccess': goToDash
},

);

}, []);

  const handleSignOut = (e) => {
    setUser({})
    document.getElementById('signInDiv').hidden = false
  }
*/

  return (
    <>
    <div id="signInDiv">
    </div>
    {/*<Routes>
      <Route path='dashboard/*' element={ <ProtectedRoutes user={user} signOut={handleSignOut}/> }></Route>
    </Routes>*/}

    </>
  )
}



export default Login;
