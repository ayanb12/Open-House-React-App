/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './Nav.css';
import logout from '../../logout.svg';
const navs = [
  {
    path: '/',
    label: 'Paid',
  },
  {
    path: '/due',
    label: 'Due',
  },
  {
    path: '/over-due',
    label: 'OverDue',
  },
  {
    path: '/teacher',
    label: 'Teacher',
  },
  {
    path: '/student',
    label: 'Student',
  },
  {
    path: '#',
    label: 'Dispatch',
  },
  {
    path: '/configs',
    el: (
      <>
        <div class="dropdown">
          <button class="dropbtn">
            Configs
            <i
              style={{ display: 'block', marginLeft: '10px' }}
              class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content">
            <a href="/configs/latefee">Late Fee</a>
            <a href="/configs/prorata">Pro Rata</a>
            <a href="/configs/overridefee">Over ride Fee</a>
          </div>
        </div>{' '}
      </>
    ),
  },
  {
    el: <img alt="logout" src={logout} />,
  },
];
export const Nav = () => {
  return (
    <nav>
      <ul>
        {navs.map((item, i) => (
          <li
            key={`nave-${i}`}
            className={window.location.pathname === item.path ? 'active' : ''}>
            {item.el ? item.el : <a href={item.path}>{item.label}</a>}
          </li>
        ))}
      </ul>
    </nav>
  );
};
