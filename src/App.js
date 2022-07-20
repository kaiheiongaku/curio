import React, { useEffect, useState } from 'react';
import { Route, Routes, HashRouter } from 'react-router-dom';
import { Navigate, NavLink } from 'react-router-dom';
import './App.css';


/*Application export*/
import ProtectedRoutes from './Components/ProtectedRoutes.js';
import NavBar from './Components/NavBar.js';

/*apollo-client/gql hooks*/
import gql from 'graphql-tag';
import { Mutation } from '@apollo/react-components';
import Login from './Components/Login';

const CREATE_USER = gql`
mutation CreateUser {
  createUser(input: {email: $email, isAdmin: Boolean}) {
    id
    isAdmin
    email
  }
}
`;

function App() {
  const [user, setUser] = useState('')

  const handleSignOut = (e) => {
    setUser({})
    document.getElementById('signInDiv').hidden = false
  }

//If we have no user, we want to show the sign-in button
//If we have a user, we want to show the dashboard/log-out functionality

  return (
    <>
      <main className="App">
            <NavBar />
     <Mutation mutation={CREATE_USER}>
      {(createUser, { data }) => (
        createUser({ variables: {email: user.email, isAdmin: true}})
        )} 
      </Mutation>
        <Routes>
            <Route path="/" element={<Login />}></Route>
            <Route path="/dashboard" element={ <ProtectedRoutes user={user} signOut={handleSignOut}/> }></Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
