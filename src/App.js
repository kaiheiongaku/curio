import React, { useEffect, useState } from 'react';
import { HashRouter, Switch, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import './App.css';

/*libraries*/
import axios from 'axios';

/*Application export*/
import Login from './Components/Login.js';
import Dashboard from './Components/Dashboard.js';

axios.defaults.headers.common['X-Requested-With'] = 'XmlHttpRequest';

const ProtectedRoutes = ({children, authRequired, ...rest}) => {
  return (
    <Route {...rest}>
      {!authRequired ? children : <Navigate to="/login" />}
      </Route>
  );
};


function App(props) {

  /*Is authentication required? */
  const [authRequired, setAuthRequired] = useState(false);
  const [logoutError, showLogoutError] = useState(false)

  useEffect(() => {
    async function fetchData() {
      if(!authRequired) {
        try {
          const r = await axios.get('url')
        } catch(e) {
          if(e.response && e.response.status === 401) {
            setAuthRequired(true)
          }
        }
      }
    }
    fetchData();
  }, [authRequired]);

  return (
    <main className="App">
         <HashRouter>
                <Switch>
                    <Route path="/login">
                        <Login
                            authRequired={authRequired} setAuthRequired={setAuthRequired}
                            clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}
                            />
                    </Route>
                    <ProtectedRoute authRequired={authRequired} path="/">
                        <Hello setAuthRequired={setAuthRequired} />
                    </ProtectedRoute>
                </Switch>
            </HashRouter>
    </main>
  );
}

export default App;
