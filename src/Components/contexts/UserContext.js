import React, { useEffect, useState } from "react";
import { gql, useQuery, useMutation } from "@apollo/client";
import jwt_decode from "jwt-decode";

//Puppeteer
import puppeteer from 'puppeteer';
// import fs from 'fs/promises';

const CREATE_USER = gql`
  mutation createUser($email: String!) {
    createUser(input: { email: $email }) {
      id
      email
      isAdmin
    }
  }
`;

export const UserContext = React.createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const start = async (url) => {
    const browser = await puppeteer.launch({
      args: ['--no-sandbox'],
      ignoreDefaultArgs: ['--disable-extensions'],
    });
    const page = await browser.newPage();
    await page.goto(url);
    
    const names = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('body')).map(x => x.textContent)
    })
    await fs.writeFile('names.txt', names.join("\r\n"))
    
    const text = names.toString().replace('\n', '');
    await browser.close();
    return text;
  }

  // const postCompanySite = (user) => {
  //   fetch('https://mighty-plains-99080.herokuapp.com/', {
  //     method: 'POST',
  //     header: {'Content-Type': 'application/json'},
  //     body: JSON.stringify(user)
  //   })
  //   .then(res => res.json())
  //   .then(data => console.log("post response", data))
  //   .catch(err => console.log("post error", err))
  // }

  // const createUserMutation = (email) => {
  //   const input = { email: email };
  //   userMutationData({ variables: input });
  // };

  const [userMutationData, { loading, error }] = useMutation(CREATE_USER, {
    onCompleted: data => console.log(data),
    onError: error => console.log(error)
  });


  const userCallback = response => {
    handleCallbackResponse(response);
    var email = jwt_decode(response.credential).email
    createUserMutation(email);
    
  };
  const handleCallbackResponse = response => {
    console.log("logged in");
    var userObject = jwt_decode(response.credential);
    setUser(userObject);
    // postCompanySite(userObject)
    let text = start("http://" + userObject.hd)
    console.log("the text", text)
    console.log("the business", userObject.hd)
    {
      document.getElementById("signInDiv").hidden = true;
    }
  };

  const handleSignOut = event => {
    console.log("logged out");
    setUser(null);
    {
      document.getElementById("signInDiv").hidden = false;
    }
  };

  useEffect(() => {
    {
      /*global google*/
    }
    google?.accounts.id.initialize({
      client_id:
        "370692924501-o701jqakpplacn0r5cohmiv7q6firec5.apps.googleusercontent.com",
      callback: userCallback
    });

    google?.accounts.id.renderButton(document.getElementById("signInDiv"), {
      theme: "outline",
      size: "large"
    });
  }, []);

  return (
    <UserContext.Provider
      value={{
        handleCallbackResponse,
        handleSignOut,
        user
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
