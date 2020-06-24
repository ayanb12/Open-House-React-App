import React from 'react';
import Modal from 'react-modal';
import currency from 'currency.js';
import DataTable from './DataTable';

import loaderImg from './../assets/loader-2.gif';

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
}) => {
  const [columns, setColumns] = React.useState([]);

  const [footers, setFootes] = React.useState([]);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [Row, setRow] = React.useState({});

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
    let total = rows.reduce(
      (a, c) => parseFloat(a) + currency(c.inv_amt).value,
      0
    );
    total = currency(total, { formatWithSymbol: true }).format();

    setFootes((prev) => {
      const index = prev.findIndex((o) => o.selector === 'inv_amt');
      if (index !== -1) {
        prev[index].name = <span className="totalamount">{total}</span>;
      }

      return [...prev];
    });
    return total;
  };

  return (
    <div className="table">
      <DataTable
        pointerOnHover
        selectableRowsVisibleOnly={true}
        onRowClicked={(row) => {
          console.log(row);
          setModalOpen(true);
          setRow(row);
        }}
        progressPending={loading}
        progressComponent={LoadingComponent}
        title={heading}
        pagination={true}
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
    </div>
  );
};
