import React from 'react';
import MainPage from './MainPage.js';

const ProtectedRoutes = ({user, signOut}) => {
  let showData = user.email_verified ? <MainPage user={user} signOut={signOut} /> : null;
  return (
    <section className="dashboard">
    {showData}
    </section>
  );
};



export default ProtectedRoutes;