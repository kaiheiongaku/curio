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

axios.defaults.headers.common['X-Requested-With'] = 'XmlHttpRequest';


function App() {
  /*Is authentication required? */
  const [user, setUser] = useState({})

  const handleCallbackResponse = (response) => {
    console.log("Encoded JWT ID token: " + response.credential);
    var userObject = jwt_decode(response.credential);
    console.log(userObject);
    setUser(userObject)
    document.getElementById('signInDiv').hidden = true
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
      { theme: 'outline', size: 'large'}
    )
  }, [])

//If we have no user, we want to show the sign-in button
//If we have a user, we want to show the dashboard/log-out functionality

  return (
    <>
      <NavBar />
      <main className="App">
            <div id="signInDiv"></div>
            { Object.keys(user).length != 0 &&
            <button id="signOutButton" onClick={(e) => handleSignOut()}>Sign Out</button>
            }
            { user &&
              <div>
                <img src={user.picture}/>
                <h3>{user.name}</h3>
              </div>}
        <Routes>
            <Route path="/dashboard" element={ <ProtectedRoutes/> }></Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
