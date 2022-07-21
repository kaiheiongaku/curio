import './index.css';
import App from './App';
import {BrowserRouter} from 'react-router-dom';
import React from 'react';
import { render } from 'react-dom';
import reportWebVitals from './reportWebVitals';


import { ApolloProvider } from '@apollo/react-hooks';
import ApolloClient from 'apollo-boost';

const httpLink = new HttpLink({
  uri: 'https://megaphone-api.herokuapp.com/graphql'
});

const operationNameLink = new ApolloLink((operation, forward) => {
  operation.setContext(({ headers }) => ({
    headers: {
      'x-gql-operation-name': operation.operationName,
      ...headers
    }
  }))
  return forward(operation);
})

const client = new ApolloClient({
  link: concat(operationNameLink, httpLink),
  cache: new InMemoryCache()
});



// const client = new ApolloClient({
//   uri: 'https://megaphone-api.herokuapp.com/graphql'
// });

// const operationNameLink = new ApolloLink((operation, forward) => {
//   operation.setContext(({ headers }) => ({
//     headers: {
//       'x-gql-operation-name': operation.operationName,
//       ...headers
//     }
//   }))
//   return forward(operation);
//})



const rootElement = document.getElementById('root')
render(
  <ApolloProvider client={client}>
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  </ApolloProvider>,
  rootElement
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
