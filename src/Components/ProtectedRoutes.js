import React from 'react';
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