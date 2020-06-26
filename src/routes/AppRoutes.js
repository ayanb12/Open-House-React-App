import React from "react";
import { Switch } from "react-router-dom";
import Route from "./Route";
import Paid from "../containers/Paid/Paid";
import Due from "../containers/Due/Due";
import OverDue from "../containers/OverDue/OverDue";
import Teacher from "./../containers/Teacher/index";
import Student from "../containers/Student/index";

export default function AppRoutes() {
  return (
    <Switch>
      <Route path="/" exact component={Paid} />
      <Route path="/due" exact component={Due} />
      <Route path="/over-due" exact component={OverDue} />
      <Route path="/teacher" exact component={Teacher} />
      <Route path="/student" exact component={Student} />
    </Switch>
  );
}
