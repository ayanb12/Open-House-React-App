import React from "react";
import Modal from "react-modal";
import { Table } from "../../components/Table";
import { getAllTeacherData } from "./actions";
import { connect } from "react-redux";

const customModalStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

const colums = [
  {
    id: "name",
    label: "Name",
  },
  {
    id: "no",
    label: "Number",
  },
  {
    id: "sub",
    label: "Subject",
  },
  {
    id: "stn",
    label: "Standard",
  },
  {
    id: "ttl_col",
    label: "Total Collected",
  },
  {
    id: "ttl_oh_shr",
    label: "Total OH Share",
  },
  {
    id: "ttl_part_shr",
    label: "Total Partner Share",
  },
  {
    id: "ttl_disp",
    label: "Total Dispatched",
  },
  {
    id: "pen_disp",
    label: "Pending Dispatch",
  },
  {
    id: "ttl_gst",
    label: "Total GST",
  },
  {
    id: "tran_fees",
    label: "Transaction fees",
  },
  // {
  //   id: 'button',
  //   label: 'Check Invoice',
  // },
];

const colums5 = [
  {
    id: "name",
    label: "Name",
  },
  {
    id: "number",
    label: "Number",
  },
  {
    id: "subject",
    label: "Subject",
  },
  {
    id: "standard",
    label: "Standard",
  },
  {
    id: "total_revenue",
    label: "Total Collected",
  },
  {
    id: "oh_revenue",
    label: "Total OH Share",
  },
  {
    id: "partner_share",
    label: "Total Partner Share",
  },
  {
    id: "total_dispatch",
    label: "Total Dispatched",
  },
  {
    id: "pending_dispatch",
    label: "Pending Dispatch",
  },
  {
    id: "total_gst",
    label: "Total GST",
  },
  {
    id: "transaction_fee",
    label: "Transaction fees",
  },
];

const footers = [
  {
    id: "name",
    label: "",
  },
  {
    id: "no",
    label: "",
  },
  {
    id: "sub",
    label: "",
  },
  {
    id: "stn",
    label: "",
  },
  {
    id: "ttl_col",
    label: "$0",
  },
  {
    id: "ttl_oh_shr",
    label: "$0",
  },
  {
    id: "ttl_part_shr",
    label: "$0",
  },
  {
    id: "ttl_disp",
    label: "$0",
  },
  {
    id: "pen_disp",
    label: "$0",
  },
  {
    id: "ttl_gst",
    label: "$0",
  },
  {
    id: "tran_fees",
    label: "$0",
  },
  // {
  //   id: 'button',
  //   label: '',
  // },
];

const Teacher = ({ getAllTeacherData, teacherData, loading }) => {
  const [tableData, setTableData] = React.useState([]);
  const [modalOpen2, setModalOpen2] = React.useState(false);
  const [columns2, setColumns2] = React.useState([]);
  const [Row2, setRow2] = React.useState({});

  React.useEffect(() => {
    getAllTeacherData();
  }, []);

  React.useEffect(() => {
    let data = setFields(teacherData);
    setTableData(data);
  }, [teacherData]);

  React.useEffect(() => {
    setColumns2((prev) => {
      prev = colums5.map((o) => ({
        name: o.label,
        selector: o.id,
        sortable: true,
      }));

      return [...prev];
    });
  }, []);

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
        // button: (
        //   <button
        //     style={{
        //       padding: "0.5rem 1rem",
        //       backgroundColor: "#ff6961",
        //       color: "white",
        //       cursor: "pointer",
        //       border: "0",
        //       borderRadius: "4px",
        //       boxShadow: "0 8px 6px -6px black",
        //     }}
        //     onClick={() => {
        //       console.log(item);
        //       setModalOpen2(true);
        //       setRow2(item);
        //     }}
        //   >
        //     Details
        //   </button>
        // ),
      });
    });

    return temp;
  };

  return (
    <>
      <Table
        loading={loading}
        data={tableData}
        tableColumns={colums}
        tableFooters={footers}
        rowClickShow={false}
        totalTeacher={teacherData.length}
      />

      <Modal style={customModalStyles} isOpen={modalOpen2}>
        <div className="info-container">
          <span
            className="close"
            onClick={() => {
              setModalOpen2(false);
              setRow2({});
            }}
          >
            x
          </span>
          {columns2.map((item, i) => (
            <div key={"info-" + i}>
              <label>{item.name}</label>
              {Row2[item.selector]}
            </div>
          ))}
          <div>
            <button>Invoice</button>
          </div>
        </div>
      </Modal>
    </>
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
