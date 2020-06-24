import React from "react";
import { Switch } from "react-router-dom";
import Route from "./Route";
import Paid from "../pages/Paid/Paid";
import Due from "../pages/Due/Due";
import OverDue from "../pages/OverDue/OverDue";

export default function AppRoutes() {
  return (
    <Switch>
      <Route path="/" exact component={Paid} />
      <Route path="/due" exact component={Due} />
      <Route path="/over-due" exact component={OverDue} />
    </Switch>
  );
}
