import React from 'react';
import { Table } from '../../components/Table';
import { connect } from 'react-redux';
import { getAllDueData } from './actions';

/* 
Student Name
Student Number
Student Class
Student Subject
Student Batch Name
Teacher Name
Invoice Number
Invoice Month
Invoice Amount


*/

const colums = [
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
];

const footers = [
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
    label: (
      <strong style={{ fontSize: 16, marginLeft: '-40px' }}>
        Total Amount:{' '}
      </strong>
    ),
  },
  {
    id: 'inv_amt',
    label: '$0',
  },
];

const Due = ({ getAllDueData, dueData, loading, match }) => {
  const [tableData, setTableData] = React.useState([]);
  React.useEffect(() => {
    getAllDueData();
    console.log(match);
  }, []);

  React.useEffect(() => {
    let data = setFields(dueData);
    setTableData(data);
  }, [dueData]);

  const setFields = (paidData) => {
    const temp = [];
    paidData.map((item) => {
      temp.push({
        std_name: item.student_name,
        std_no: item.student_number,
        std_class: item.student_class,
        std_sub: item.student_subject,
        std_bat_nam: item.student_batch,
        std_teacher: item.teacher_name,
        inv_no: item.invoice_number,
        inv_month: item.invoice_month,
        inv_amt: item.invoice_amount,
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
    dueData: state.due.dueData,
    loading: state.due.loading,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getAllDueData: () => dispatch(getAllDueData()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Due);

// React.useEffect(() => {
//   setLoading(true);
//   (async function () {
//     try {
//       const { data } = await getData();

//       setTableData((prev) => {
//         data.map((item) => {
//           prev.push({
//             std_name: item.student_name,
//             std_no: item.student_number,
//             std_class: item.student_class,
//             std_sub: item.student_subject,
//             std_bat_nam: item.student_batch,
//             std_teacher: item.teacher_name,
//             inv_no: item.invoice_number,
//             inv_month: item.invoice_month,
//             inv_amt: item.invoice_amount,
//           });
//         });
//         setLoading(false);
//         return [...prev];
//       });
//     } catch (e) {
//       console.log(e);
//     }
//   })();
//   // eslint-disable-next-line react-hooks/exhaustive-deps
// }, []);
