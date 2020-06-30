import React from 'react';
import { Switch } from 'react-router-dom';
import Route from './Route';
import Paid from '../containers/Paid/index';
import Due from '../containers/Due/index';
import OverDue from '../containers/OverDue/index';
import Teacher from './../containers/Teacher/index';
import Student from '../containers/Student/index';
import LateFee from './../containers/Configs/LateFee/index';
import OverrideFee from './../containers/Configs/OverrideFee/index';
import ProRata from './../containers/Configs/ProRata/index';

export default function AppRoutes() {
  return (
    <Switch>
      <Route path="/" exact component={Paid} />
      <Route path="/due" exact component={Due} />
      <Route path="/over-due" exact component={OverDue} />
      <Route path="/teacher" exact component={Teacher} />
      <Route path="/student" exact component={Student} />
      <Route path="/configs/latefee" exact component={LateFee} />
      <Route path="/configs/prorata" exact component={ProRata} />
      <Route path="/configs/overridefee" exact component={OverrideFee} />
    </Switch>
  );
}
