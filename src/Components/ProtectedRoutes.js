import React from 'react';
import { Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import Dashboard from './Dashboard.js';

const ProtectedRoutes = ({user, signOut}) => {
  let showData = user.email_verified ? <Dashboard user={user} signOut={signOut} /> : null;
  return (
    <section className="dashboard">
    {showData}
    </section>
  );
};



export default ProtectedRoutes;