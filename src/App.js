import React from 'react';
import './App.css';
import { Header } from './components/Header';
import { Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { Provider } from 'react-redux';
import store from './store';
import history from './routes/history';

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
