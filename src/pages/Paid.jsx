import React from 'react';

import { Table } from '../components/Table';
import { connect } from 'react-redux';
import { getAllPaidData } from './../actions/paid';

const colums = [
  {
    id: 'time',
    label: 'Time',
  },
  {
    id: 'std_name',
    label: 'Std name',
  },
  {
    id: 'std_no',
    label: 'Std no.',
  },
  {
    id: 'std_class',
    label: 'Std class',
  },
  {
    id: 'std_sub',
    label: 'Std sub',
  },
  {
    id: 'std_bat_nam',
    label: 'Std batch name',
  },
  {
    id: 'std_teacher',
    label: 'teacher name',
  },
  {
    id: 'inv_no',
    label: 'Inv. no.',
  },
  {
    id: 'inv_month',
    label: 'Inv. Month',
  },
  {
    id: 'inv_amt',
    label: 'Inv. Amount',
  },
  {
    id: 'overdue_days',
    label: 'Overdue days',
  },
  {
    id: 'late_fee',
    label: 'Late Fee Amount',
  },
  {
    id: 'pay_id',
    label: 'Payment ID',
  },
];

const footers = [
  {
    id: 'time',
    label: '',
  },
  {
    id: 'std_name',
    label: '',
  },
  {
    id: 'std_no',
    label: '',
  },
  {
    id: 'std_class',
    label: '',
  },
  {
    id: 'std_sub',
    label: '',
  },
  {
    id: 'std_bat_nam',
    label: '',
  },
  {
    id: 'std_teacher',
    label: '',
  },
  {
    id: 'inv_no',
    label: '',
  },
  {
    id: 'inv_month',
    label: <strong style={{ fontSize: 16 }}>Total Amount: </strong>,
  },
  {
    id: 'inv_amt',
    label: '$0',
  },
  {
    id: 'overdue_days',
    label: '',
  },
  {
    id: 'late_fee',
    label: '',
  },
  {
    id: 'pay_id',
    label: '',
  },
];

const Paid = ({ getAllPaidData, paidData, loading }) => {
  const [tableData, setTableData] = React.useState([]);
  //   const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    getAllPaidData();
  }, []);

  React.useEffect(() => {
    let data = setFields(paidData);
    setTableData(data);
  }, [paidData]);

  const setFields = (paidData) => {
    const temp = [];
    paidData.map((item) => {
      temp.push({
        time: item.timestamp,
        std_name: item.student_name,
        std_no: item.student_number,
        std_class: item.student_class,
        std_sub: item.student_subject,
        std_bat_nam: item.student_batch,
        std_teacher: item.teacher_name,
        inv_no: item.invoice_number,
        inv_month: item.invoice_month,
        inv_amt: item.invoice_amount,
        overdue_days: item.overdue_days,
        late_fee: item.late_fee_amount,
        pay_id: item.razorpay_payment_id,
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
    paidData: state.paid.paidData,
    loading: state.paid.loading,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getAllPaidData: () => dispatch(getAllPaidData()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Paid);
