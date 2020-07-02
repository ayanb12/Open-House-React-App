import React, { useState } from 'react';
import DataTable from '../../../components/DataTable';
import loaderImg from '../../../assets/loader-2.gif';
import Modal from 'react-modal';
import { v4 as uuidv4 } from 'uuid';

const columns = [
  {
    name: 'Student Name',
    selector: 'student_name',
    sortable: true,
  },
  {
    name: 'Teacher Profile Uid',
    selector: 'teacher_profile_uid',
    sortable: true,
  },
  {
    name: 'Batch Uuid',
    selector: 'batch_uuid',
    sortable: true,
  },
  {
    name: 'Checkbox',
    selector: 'check',
    sortable: false,
  },
  {
    name: 'Fee',
    selector: 'fee',
    sortable: true,
  },
  {
    name: 'OH Share',
    selector: 'oh_share',
    sortable: true,
  },
  {
    name: 'Teacher Share',
    selector: 'teacher_share',
    sortable: true,
  },
  {
    name: 'Action',
    selector: 'action',
    sortable: true,
  },
];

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
    height: '350px',
    width: '310px',
  },
};

const LoadingComponent = (
  <div style={{ height: 100, width: 100 }}>
    <img alt="" src={loaderImg} />
  </div>
);

const ConfigTable = () => {
  const [checkBoxClick, setCheckBoxClick] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [tempId, setTempId] = useState('');
  const [formData, setFormData] = useState({
    fee: 0,
    oh_share: 0,
    teacher_share: 0,
  });

  const [dataArr, setDataArr] = useState([
    {
      id: 1,
      student_name: 'Conan the Barbarian',
      teacher_profile_uid: '1982',
      batch_uuid: '1122',
      check: (
        <input
          onChange={(e) => setCheckBoxClick(e.target.checked)}
          style={{
            display: 'block',
            height: '20px',
            width: '20px',
            cursor: 'pointer',
          }}
          type="checkbox"
          id="vehicle1"
          name="vehicle1"
          value="Bike"></input>
      ),
      fee: 20,
      oh_share: 2000,
      teacher_share: 1000,
      action: (
        <>
          <button
            disabled={checkBoxClick}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              marginRight: '10px',
              border: 'none',
            }}
            onClick={() => editClick(1)}>
            Edit
          </button>{' '}
          <button
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              marginRight: '10px',
              border: 'none',
            }}
            onClick={() => deleteClick(1)}>
            {' '}
            Delete
          </button>
        </>
      ),
    },
  ]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const editClick = (id) => {
    setTempId(id);
    setEditModalOpen(true);
  };

  const deleteClick = (id) => {
    const filteredItems = dataArr.filter((item) => item.id !== id);

    setDataArr(filteredItems);
  };

  const editItem = (e) => {
    e.preventDefault();

    let array2 = dataArr.map((el) => {
      let returnValue = { ...el };

      if (el.id === 1) {
        returnValue = {
          id: 1,
          student_name: 'Conan the Barbarian',
          teacher_profile_uid: '1982',
          batch_uuid: '1122',
          check: (
            <input
              style={{
                display: 'block',
                height: '20px',
                width: '20px',
                cursor: 'pointer',
              }}
              type="checkbox"
              id="vehicle1"
              name="vehicle1"
              value="Bike"></input>
          ),
          fee: formData.fee,
          oh_share: formData.oh_share,
          teacher_share: formData.teacher_share,
          action: (
            <>
              {' '}
              <button
                disabled={false}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#ff6961',
                  color: 'white',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  boxShadow: '0 8px 6px -6px black',
                  marginRight: '10px',
                  border: 'none',
                }}
                onClick={() => editClick(el.id)}>
                Edit
              </button>{' '}
              <button
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#ff6961',
                  color: 'white',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  boxShadow: '0 8px 6px -6px black',
                  marginRight: '10px',
                  border: 'none',
                }}
                onClick={() => deleteClick(el.id)}>
                {' '}
                Delete
              </button>
            </>
          ),
        };
      }

      return returnValue;
    });

    setDataArr(array2);

    setEditModalOpen(false);
    setFormData({
      start: 1,
      end: 1,
      mode: '',
      val: 0,
    });
  };

  return (
    <div className="table">
      <DataTable
        selectableRowsVisibleOnly={true}
        progressPending={false}
        progressComponent={LoadingComponent}
        responsive={true}
        overflowY={true}
        fixedHeader={true}
        columns={columns}
        data={dataArr}
        customStyles={tablestyles}
        style={{ height: '450px' }}
      />

      {/* Edit modal */}
      <Modal
        style={customModalStyles}
        isOpen={editModalOpen}
        ariaHideApp={false}>
        <div className="info-container">
          <span
            className="close"
            onClick={() => {
              setEditModalOpen(false);
            }}>
            x
          </span>

          <form
            onSubmit={(e) => editItem(e)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}>
            <div>
              <label
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}>
                Fee
              </label>
              <input
                style={{
                  width: '190px',
                  padding: '0.4rem',
                  marginTop: '12px',
                  border: '2px solid #435ada',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                }}
                type="number"
                name="fee"
                value={formData.fee}
                placeholder="Enter Fee"
                onChange={(e) => handleChange(e)}
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}>
                OH Share{' '}
              </label>
              <input
                style={{
                  width: '190px',
                  padding: '0.4rem',
                  marginTop: '12px',
                  border: '2px solid #435ada',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                }}
                type="number"
                name="oh_share"
                value={formData.oh_share}
                placeholder="Enter Oh Share"
                onChange={(e) => handleChange(e)}
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}>
                Teacher Share{' '}
              </label>
              <input
                style={{
                  width: '190px',
                  padding: '0.4rem',
                  marginTop: '12px',
                  border: '2px solid #435ada',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                }}
                type="number"
                name="teacher_share"
                value={formData.teacher_share}
                placeholder="Enter Teacher Share"
                onChange={(e) => handleChange(e)}
              />
            </div>

            <div>
              <input
                style={{
                  marginTop: '14px',
                  padding: '0.4rem 0.8rem',
                  backgroundColor: '#435ada',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  letterSpacing: '1.1px',
                  borderRadius: '5px',
                }}
                type="submit"
                value="Submit Data"
              />
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default ConfigTable;

{
  /* <Modal style={customModalStyles} isOpen={modalOpen} ariaHideApp={false}>
        <div className="info-container">
          <span
            className="close"
            onClick={() => {
              setModalOpen(false);
            }}>
            x
          </span>

          <form
            onSubmit={(e) => addItem(e)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}>
            <div>
              <label
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}>
                Start Date{' '}
              </label>
              <select
                defaultValue={'DEFAULT'}
                onChange={(e) => handleChange(e)}
                name="start"
                style={{
                  display: 'block',
                  padding: '0.3rem',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  width: '205px',
                  border: '2px solid #435ada',
                  margin: '12px 0',
                  color: '#435ada',
                  borderRadius: '5px',
                }}>
                <option value="DEFAULT" disabled>
                  1
                </option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
                <option value="13">13</option>
                <option value="14">14</option>
                <option value="15">15</option>
                <option value="16">16</option>
                <option value="17">17</option>
                <option value="18">18</option>
                <option value="19">19</option>
                <option value="20">20</option>
                <option value="21">21</option>
                <option value="22">22</option>
                <option value="23">23</option>
                <option value="24">24</option>
                <option value="25">25</option>
                <option value="26">26</option>
                <option value="27">27</option>
                <option value="28">28</option>
                <option value="29">29</option>
                <option value="30">30</option>
                <option value="31">31</option>
              </select>
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}>
                End Date{' '}
              </label>
              <select
                defaultValue={'DEFAULT'}
                onChange={(e) => handleChange(e)}
                name="end"
                style={{
                  display: 'block',
                  padding: '0.3rem',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  width: '205px',
                  border: '2px solid #435ada',
                  margin: '12px 0',
                  color: '#435ada',
                  borderRadius: '5px',
                }}>
                <option value="DEFAULT" disabled>
                  1
                </option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
                <option value="13">13</option>
                <option value="14">14</option>
                <option value="15">15</option>
                <option value="16">16</option>
                <option value="17">17</option>
                <option value="18">18</option>
                <option value="19">19</option>
                <option value="20">20</option>
                <option value="21">21</option>
                <option value="22">22</option>
                <option value="23">23</option>
                <option value="24">24</option>
                <option value="25">25</option>
                <option value="26">26</option>
                <option value="27">27</option>
                <option value="28">28</option>
                <option value="29">29</option>
                <option value="30">30</option>
                <option value="31">31</option>
              </select>
            </div>

            <div>
              <select
                defaultValue={'DEFAULT'}
                onChange={(e) => handleChange(e)}
                name="mode"
                style={{
                  display: 'block',
                  padding: '0.3rem',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  width: '205px',
                  border: '2px solid #435ada',
                  margin: '12px 0',
                  color: '#435ada',
                  borderRadius: '5px',
                }}>
                <option value="DEFAULT" disabled>
                  Select Mode
                </option>
                <option value="Absolute">Absolute</option>
                <option value="Percentage">Percentage</option>
              </select>
            </div>

            <div>
              <input
                style={{
                  width: '190px',
                  padding: '0.4rem',
                  marginTop: '12px',
                  border: '2px solid #435ada',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                }}
                type="number"
                step="0.1"
                name="val"
                value={formData.val}
                placeholder="Enter value"
                onChange={(e) => handleChange(e)}
              />
            </div>

            <div>
              <input
                style={{
                  marginTop: '14px',
                  padding: '0.4rem 0.8rem',
                  backgroundColor: '#435ada',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  letterSpacing: '1.1px',
                  borderRadius: '5px',
                }}
                type="submit"
                value="Submit Data"
              />
            </div>
          </form>
        </div>
      </Modal> */
}
