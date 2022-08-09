import React, { useEffect, useState } from "react";
import { gql, useQuery } from "@apollo/client";
import jwt_decode from "jwt-decode";

export const UserContext = React.createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const userCallback = response => {
    handleCallbackResponse(response);
    /*createUserMutation();*/
  };
  const handleCallbackResponse = response => {
    console.log("logged in");
    var userObject = jwt_decode(response.credential);
    setUser(userObject);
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
    google.accounts.id.initialize({
      client_id:
        "370692924501-o701jqakpplacn0r5cohmiv7q6firec5.apps.googleusercontent.com",
      callback: userCallback
    });

    google.accounts.id.renderButton(document.getElementById("signInDiv"), {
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
