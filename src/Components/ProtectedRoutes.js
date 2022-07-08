import React from 'react';
import { Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import Dashboard from './Dashboard.js';

const ProtectedRoutes = ({children, setAuthRequired, authRequired, ...rest}) => {
  return (
    <Route {...rest}>
      {!authRequired ? <Dashboard setAuthRequired={setAuthRequired} /> : <Navigate to="/login" />}
      </Route>
  );
};



export default ProtectedRoutes;