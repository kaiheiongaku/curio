import React, { useEffect, useState } from 'react';
import { Route, Routes, HashRouter } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import jwt_decode from 'jwt-decode';
import './App.css';

/*libraries*/
import axios from 'axios';

/*Application export*/
import Dashboard from './Components/Dashboard.js';
import ProtectedRoutes from './Components/ProtectedRoutes.js';
import NavBar from './Components/NavBar.js';

/*apollo-client/gql hooks*/
import gql from 'graphql-tag';
import { Mutation } from '@apollo/react-components';

axios.defaults.headers.common['X-Requested-With'] = 'XmlHttpRequest';

// const CREATE_USER = gql`
// mutation CreateUser {
//   createUser(input: {email: $email, isAdmin: Boolean}) {
//     id
//     isAdmin
//     email
//   }
// }
// `;

function App() {
  const [user, setUser] = useState({})

  console.log(user.name)
  console.log(user.email)

  const handleCallbackResponse = (response) => {
    console.log("Encoded JWT ID token: " + response.credential);
    var userObject = jwt_decode(response.credential);
    console.log(userObject);
    setUser(userObject)
    document.getElementById('signInDiv').hidden = true;
  }

  const handleSignOut = (e) => {
    setUser({})
    document.getElementById('signInDiv').hidden = false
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
        'login_uri': 'http://localhost:3000/dashboard'}
    )
  }, [])

//If we have no user, we want to show the sign-in button
//If we have a user, we want to show the dashboard/log-out functionality

  return (
    <>
      <main className="App">
            <NavBar />
    {/* {/* <Mutation mutation={CREATE_USER}>
      {(createUser, { data }) => (
        createUser({ variables: {email: user.email, isAdmin: true}})
        )} }
      </Mutation> */}
            <div id="signInDiv"></div> 
        <Routes>
            <Route path="/dashboard" element={ <ProtectedRoutes user={user} signOut={handleSignOut}/> }></Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
