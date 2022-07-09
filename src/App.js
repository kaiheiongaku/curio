import React, { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import './App.css';

/*libraries*/
import axios from 'axios';

/*Application export*/
import Login from './Components/Login.js';
import Dashboard from './Components/Dashboard.js';
import ProtectedRoutes from './Components/ProtectedRoutes.js';
import NavBar from './Components/NavBar.js';

axios.defaults.headers.common['X-Requested-With'] = 'XmlHttpRequest';


function App(props) {

  /*Is authentication required? */
  const [authRequired, setAuthRequired] = useState(false);
  const [logoutError, showLogoutError] = useState(false)
  const [data, setData] = useState('')


  return (
    <body>
      <NavBar />
      <main>
        <Routes>
            <Route path="/" element={ <Login clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}/> }></Route>
            <Route path="/dashboard" element={ <ProtectedRoutes/> }></Route>
        </Routes>
      </main>
    </body>
  );
}

export default App;
