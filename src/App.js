import React from "react";
import "./App.css";
import { Header } from "./components/Header/Header";
import { Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { Provider } from "react-redux";
import history from "./routes/history";
import paidReducer from "./containers/Paid/reducer";
import dueReducer from "./containers/Due/reducer";
import overDueReducer from "./containers/OverDue/reducer";
import teacherReducer from "./containers/Teacher/reducer";
import studentReducer from "./containers/Student/reducer";
import { combineReducers } from "redux";

import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
import thunk from "redux-thunk";

const rootReducer = combineReducers({
  paid: paidReducer,
  due: dueReducer,
  overDue: overDueReducer,
  teacher: teacherReducer,
  student: studentReducer,
});

const initialState = {};

const middleware = [thunk];

const store = createStore(
  rootReducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
);

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <Header />
        <div className="container">
          <Router history={history}>
            <AppRoutes />
          </Router>
        </div>
      </div>
    </Provider>
  );
}

export default App;
