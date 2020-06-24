import React from "react";
import { Route } from "react-router-dom";

export default function RouteWrapper({
  component: Component,
  isPrivate,
  ...rest
}) {
  // let authenticated = false;

  // var session_token = sessionStorage.getItem('user');
  // if (session_token) {
  //     authenticated = true
  // }
  // else {
  //     authenticated = false;
  // }

  // //Route is private and user is not logged in
  // if (isPrivate && !authenticated) {
  //     return <Redirect to="/" />
  // }

  return <Route {...rest} component={Component} />;
}
