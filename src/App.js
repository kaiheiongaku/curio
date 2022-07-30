import React, { useEffect, useState } from 'react';
import { Route, Routes, HashRouter } from 'react-router-dom';
import { Navigate, NavLink } from 'react-router-dom';
import './App.css';


/*Application export*/
import ProtectedRoutes from './Components/ProtectedRoutes.js';
import NavBar from './Components/NavBar.js';

/*apollo-client/gql hooks*/
import Login from './Components/Login';


function App() {
  return (
    <>
      <main className="App">
            <NavBar />
        <Routes>
            <Route path="*" element={<Login />}></Route>
            {/* <Route path="/dashboard" element={ <ProtectedRoutes user={user} signOut={handleSignOut}/> }></Route> */}
        </Routes>
      </main>
    </>
  );
}

export default App;
