import React, { useContext, useEffect, useState } from 'react';
import { UserContext, UserContextProvider } from "./Components/contexts/UserContext.js";
import Dashboard from "./Components/Dashboard.js"
import { Route, Routes, HashRouter } from 'react-router-dom';
import { Navigate, NavLink } from 'react-router-dom';
import './App.css';


/*Application export*/
import NavBar from './Components/NavBar.js';

/*apollo-client/gql hooks*/


function App() {
  const user = useContext(UserContext);
  return (
    <>
      <UserContextProvider user={user}>
      <main className="App">
            <NavBar />
            <Dashboard />
      </main>
      </UserContextProvider>
    </>
  );
}

export default App;
