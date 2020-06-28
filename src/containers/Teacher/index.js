import React from 'react';
import { Table } from '../../components/Table';
import { getAllTeacherData } from './actions';
import { connect } from 'react-redux';

const colums = [
  {
    id: 'name',
    label: 'Name',
  },
  {
    id: 'no',
    label: 'Number',
  },
  {
    id: 'sub',
    label: 'Subject',
  },
  {
    id: 'stn',
    label: 'Standard',
  },
  {
    id: 'ttl_col',
    label: 'Total Collected',
  },
  {
    id: 'ttl_oh_shr',
    label: 'Total OH Share',
  },
  {
    id: 'ttl_part_shr',
    label: 'Total Partner Share',
  },
  {
    id: 'ttl_disp',
    label: 'Total Dispatched',
  },
  {
    id: 'pen_disp',
    label: 'Pending Dispatch',
  },
  {
    id: 'ttl_gst',
    label: 'Total GST',
  },
  {
    id: 'tran_fees',
    label: 'Transaction fees',
  },
  {
    id: 'button',
    label: 'Check Invoice',
  },
];

const footers = [
  {
    id: 'name',
    label: '',
  },
  {
    id: 'no',
    label: '',
  },
  {
    id: 'sub',
    label: '',
  },
  {
    id: 'stn',
    label: '',
  },
  {
    id: 'ttl_col',
    label: '$0',
  },
  {
    id: 'ttl_oh_shr',
    label: '$0',
  },
  {
    id: 'ttl_part_shr',
    label: '$0',
  },
  {
    id: 'ttl_disp',
    label: '$0',
  },
  {
    id: 'pen_disp',
    label: '$0',
  },
  {
    id: 'ttl_gst',
    label: '$0',
  },
  {
    id: 'tran_fees',
    label: '$0',
  },
  {
    id: 'button',
    label: '',
  },
];

const Teacher = ({ getAllTeacherData, teacherData, loading }) => {
  const [tableData, setTableData] = React.useState([]);
  React.useEffect(() => {
    getAllTeacherData();
  }, []);

  React.useEffect(() => {
    let data = setFields(teacherData);
    setTableData(data);
  }, [teacherData]);

  const setFields = (teacherData) => {
    const temp = [];
    teacherData.map((item) => {
      temp.push({
        name: item.name,
        no: item.number,
        sub: item.subject,
        stn: item.standard,
        ttl_col: item.total_revenue,
        ttl_oh_shr: item.oh_revenue,
        ttl_part_shr: item.partner_share,
        ttl_disp: item.total_dispatch,
        pen_disp: item.pending_dispatch,
        ttl_gst: item.total_gst,
        tran_fees: item.transaction_fee,
        button: <button>Invoice</button>,
      });
    });

    return temp;
  };

  return (
    <Table
      loading={loading}
      data={tableData}
      tableColumns={colums}
      tableFooters={footers}
    />
  );
};

const mapStateToProps = (state) => {
  return {
    teacherData: state.teacher.teacherData,
    loading: state.teacher.loading,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getAllTeacherData: () => dispatch(getAllTeacherData()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Teacher);
