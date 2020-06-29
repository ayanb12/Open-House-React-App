import React from 'react';
import Modal from 'react-modal';
import { browserHistory } from 'react-router';
import { Link, Redirect } from 'react-router-dom';
import currency from 'currency.js';
import DataTable from './DataTable';

import loaderImg from './../assets/loader-2.gif';
import { getAllDueData } from './../containers/Due/actions';

const tablestyles = {
  headCells: {
    style: {
      backgroundColor: '#F15D34',
      color: '#ffffff',
    },
  },
};

const customModalStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
  },
};

const LoadingComponent = (
  <div style={{ height: 100, width: 100 }}>
    <img alt="" src={loaderImg} />
  </div>
);
export const Table = ({
  data,
  heading = '',
  loading,
  tableColumns,
  tableFooters,
  rowClickShow = true,
  overflowValue = false,
  styleValue = {},
  totalTeacher,
}) => {
  const [columns, setColumns] = React.useState([]);

  const [footers, setFootes] = React.useState([]);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [detailsModal, setDetailsModal] = React.useState(false);
  const [Row, setRow] = React.useState({});

  React.useEffect(() => {
    console.log(window.location.pathname);
  }, [window.location.pathname]);

  React.useEffect(() => {
    setColumns((prev) => {
      prev = tableColumns.map((o) => ({
        name: o.label,
        selector: o.id,
        sortable: true,
      }));

      return [...prev];
    });

    setFootes((prev) => {
      prev = tableFooters.map((o) => ({
        name: o.label,
        selector: o.id,
        sortable: false,
      }));

      return [...prev];
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sumAmounts = (rows) => {
    // if (rows.length !== 10) {
    setTeacherAmount(rows);
    // }
    let total = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.inv_amt).value,
      0
    );
    total = currency(total, { formatWithSymbol: true }).format();

    setFootes((prev) => {
      const index = prev.findIndex((o) => o.selector === 'inv_amt');
      if (index !== -1) {
        prev[index].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '15.6px',
              marginLeft: '10px',
            }}>
            {' '}
            {total}
          </span>
        );
      }

      return [...prev];
    });
    return total;
  };

  //   For setting teacher page total amounts..
  const setTeacherAmount = (rows) => {
    //   For total Collected
    let totalCollected = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.ttl_col).value,
      0
    );
    totalCollected = currency(totalCollected, {
      formatWithSymbol: true,
    }).format();

    // For total Dispatched
    let totalDispatched = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.ttl_disp).value,
      0
    );
    totalDispatched = currency(totalDispatched, {
      formatWithSymbol: true,
    }).format();

    // For OH Share
    let totalOhShare = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.ttl_oh_shr).value,
      0
    );
    totalOhShare = currency(totalOhShare, {
      formatWithSymbol: true,
    }).format();

    // For partner Share
    let totalPartnerShare = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.ttl_part_shr).value,
      0
    );
    totalPartnerShare = currency(totalPartnerShare, {
      formatWithSymbol: true,
    }).format();

    // For pending dispatch
    let pendingDispatch = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.pen_disp).value,
      0
    );
    pendingDispatch = currency(pendingDispatch, {
      formatWithSymbol: true,
    }).format();

    // For Total GST
    let totalGst = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.ttl_gst).value,
      0
    );
    totalGst = currency(totalGst, {
      formatWithSymbol: true,
    }).format();

    // For Transaction fees
    let transactionFees = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.tran_fees).value,
      0
    );
    transactionFees = currency(transactionFees, {
      formatWithSymbol: true,
    }).format();

    // Setting Footers

    setFootes((prev) => {
      const index0 = prev.findIndex((o) => o.selector === 'name');
      if (index0 !== -1) {
        prev[index0].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '15.6px',
              marginLeft: '20px',
            }}>
            All total names:{'  '} {totalTeacher}
          </span>
        );
      }

      const index1 = prev.findIndex((o) => o.selector === 'ttl_col');
      if (index1 !== -1) {
        prev[index1].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '14.8px',
              marginLeft: '-30px',
            }}>
            Total Collected:{'  '} {totalCollected}
          </span>
        );
      }

      const index2 = prev.findIndex((o) => o.selector === 'ttl_disp');
      if (index2 !== -1) {
        prev[index2].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '13.8px',
              marginLeft: '-30px',
            }}>
            Total Dispatched:{'  '} {totalDispatched}
          </span>
        );
      }

      const index3 = prev.findIndex((o) => o.selector === 'ttl_oh_shr');
      if (index3 !== -1) {
        prev[index3].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '13.8px',
              marginLeft: '-10px',
            }}>
            OH Share:{'  '} {totalOhShare}
          </span>
        );
      }

      const index4 = prev.findIndex((o) => o.selector === 'ttl_part_shr');
      if (index4 !== -1) {
        prev[index4].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '13.8px',
              marginLeft: '-30px',
            }}>
            Total Ptnr. Share:{'  '} {totalPartnerShare}
          </span>
        );
      }

      const index5 = prev.findIndex((o) => o.selector === 'pen_disp');
      if (index5 !== -1) {
        prev[index5].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '13.8px',
              marginLeft: '-30px',
            }}>
            Pending Dispatch:{'  '} {pendingDispatch}
          </span>
        );
      }

      const index6 = prev.findIndex((o) => o.selector === 'ttl_gst');
      if (index6 !== -1) {
        prev[index6].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '13.8px',
              marginLeft: '-30px',
            }}>
            Total GST:{'  '} {totalGst}
          </span>
        );
      }

      const index7 = prev.findIndex((o) => o.selector === 'tran_fees');
      if (index7 !== -1) {
        prev[index7].name = (
          <span
            className="totalamount"
            style={{
              fontWeight: 'bold',
              fontSize: '13.8px',
              marginLeft: '-30px',
            }}>
            Transaction fees:{'  '} {transactionFees}
          </span>
        );
      }

      return [...prev];
    });

    return totalCollected;
  };

  //   const redirectClick = () => {
  //     window.location.pathname = '/due';
  //   };

  return (
    <div className="table">
      <DataTable
        pointerOnHover
        selectableRowsVisibleOnly={true}
        onRowClicked={(row) => {
          if (rowClickShow) {
            console.log(row);
            setModalOpen(true);
            setRow(row);
          } else {
            setDetailsModal(true);
            setRow(row);
          }
        }}
        // button={true}
        progressPending={loading}
        progressComponent={LoadingComponent}
        title={heading}
        responsive={true}
        pagination={true}
        overflowY={overflowValue}
        style={styleValue}
        fixedHeader={true}
        columns={columns}
        footers={footers}
        data={data}
        customStyles={tablestyles}
        allRowsPerPage={(allrows) => {
          sumAmounts(allrows);
        }}
      />
      <Modal style={customModalStyles} isOpen={modalOpen}>
        <div className="info-container">
          <span
            className="close"
            onClick={() => {
              setModalOpen(false);
              setRow({});
            }}>
            x
          </span>
          {columns.map((item, i) => (
            <div key={'info-' + i}>
              <label>{item.name}</label>
              {Row[item.selector]}
            </div>
          ))}
          <div>
            <button>Invoice</button>
          </div>
        </div>
      </Modal>

      <Modal style={customModalStyles} isOpen={detailsModal}>
        <div className="info-container">
          <span
            className="close"
            style={{ marginTop: '-20px' }}
            onClick={() => {
              setDetailsModal(false);
            }}>
            x
          </span>
          <p style={{ padding: '1.2rem' }}>
            What do you want to see for {'  '}
            <span style={{ fontWeight: 'bold' }}>{Row['name']}</span>
            {'  '}?
          </p>{' '}
          <Link
            to="/"
            onClick={() => (window.location.pathname = '/')}
            style={{
              display: 'block',
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              border: '0',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              width: '20%',
              textAlign: 'center',
              margin: '0 auto',
              marginBottom: '18px',
              textDecoration: 'none',
            }}>
            Paid
          </Link>
          <Link
            to="/due"
            onClick={() => (window.location.pathname = '/due')}
            style={{
              display: 'block',
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              border: '0',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              width: '20%',
              textAlign: 'center',
              margin: '0 auto',
              marginBottom: '18px',
              textDecoration: 'none',
            }}>
            Due
          </Link>
          <Link
            to="/over-due"
            onClick={() => (window.location.pathname = '/over-due')}
            style={{
              display: 'block',
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              border: '0',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              width: '20%',
              textAlign: 'center',
              margin: '0 auto',
              textDecoration: 'none',
            }}>
            OverDue
          </Link>
        </div>
      </Modal>
    </div>
  );
};
// browserHistory.push("/path");
// overflowY={true}
//         style={{
//           height: '695px',
//         }}
//         pagination={false}
//         allowOverflow={true}
