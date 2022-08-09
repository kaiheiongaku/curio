import React, { useContext, useEffect, useState } from 'react';
import { UserContext, UserContextProvider } from "./Components/contexts/UserContext";
import Dashboard from "./Components/Dashboard"
import { Route, Routes, HashRouter } from 'react-router-dom';
import { Navigate, NavLink } from 'react-router-dom';
import './App.css';


/*Application export*/
import ProtectedRoutes from './Components/ProtectedRoutes.js';
import NavBar from './Components/NavBar.js';

/*apollo-client/gql hooks*/
import Login from './Components/Login';


function App() {
  const user = useContext(UserContext);
  return (
    <>
      <UserContextProvider user={user}>
      <main className="App">
            <NavBar />
            <Login />
            <Dashboard />
        {/*<Routes>
            <Route path="/*" element={<Login />}></Route>
        </Routes>*/}
      </main>
      </UserContextProvider>
    </>
  );
}

export default App;
