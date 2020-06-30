import React, { useState } from 'react';
import DataTable from '../DataTable';
import loaderImg from './../../assets/loader-2.gif';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Modal from 'react-modal';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

const columns = [
  {
    name: 'Start',
    selector: 'start',
    sortable: true,
  },
  {
    name: 'End',
    selector: 'end',
    sortable: true,
  },
  {
    name: 'Mode',
    selector: 'mode',
    sortable: true,
  },
  {
    name: 'Value',
    selector: 'val',
    sortable: true,
  },
  {
    name: 'Action',
    selector: 'action',
    sortable: true,
  },
];

const data = [
  {
    id: 1,
    start: 'Conan the Barbarian',
    end: '1982',
    mode: 'yes',
    value: '100',
    action: (
      <>
        {' '}
        <button>Edit</button> <button> Delete</button>
      </>
    ),
  },
  {
    id: 2,
    start: 'Conan the Barbarian',
    end: '1982',
    mode: 'yes',
    value: '100',
    action: (
      <>
        {' '}
        <button>Edit</button> <button> Delete</button>
      </>
    ),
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
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [tempId, setTempId] = useState('');
  const [formData, setFormData] = useState({
    start: moment().format('M-DD-YYYY'),
    end: moment().format('M-DD-YYYY'),
    mode: '',
    val: '',
  });
  const [dataArr, setDataArr] = useState([
    {
      id: 1,
      start: 'Conan the Barbarian',
      end: '1982',
      mode: 'yes',
      val: '100',
      action: (
        <>
          {' '}
          <button
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              border: '0',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              marginRight: '10px',
              border: 'none',
            }}>
            Edit
          </button>{' '}
          <button
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#ff6961',
              color: 'white',
              cursor: 'pointer',
              border: '0',
              borderRadius: '4px',
              boxShadow: '0 8px 6px -6px black',
              marginRight: '10px',
              border: 'none',
            }}>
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
  const handleStartChange = (date) => {
    setFormData({ ...formData, start: moment(date).format('M-DD-YYYY') });
  };
  const handleEndChange = (date) => {
    setFormData({ ...formData, end: moment(date).format('M-DD-YYYY') });
  };

  const editClick = (id) => {
    setTempId(id);
    setEditModalOpen(true);
  };

  const deleteClick = (id) => {
    const filteredItems = dataArr.filter((item) => item.id !== id);

    console.log('ayan');

    setDataArr(filteredItems);
  };

  const addItem = (e) => {
    e.preventDefault();
    const uniqueId = uuidv4();

    setDataArr([
      ...dataArr,
      {
        id: uniqueId,
        start: formData.start,
        end: formData.end,
        mode: formData.mode,
        val: formData.val,
        action: (
          <>
            {' '}
            <button
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#ff6961',
                color: 'white',
                cursor: 'pointer',
                border: '0',
                borderRadius: '4px',
                boxShadow: '0 8px 6px -6px black',
                marginRight: '10px',
                border: 'none',
              }}
              onClick={() => editClick(uniqueId)}>
              Edit
            </button>{' '}
            <button
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#ff6961',
                color: 'white',
                cursor: 'pointer',
                border: '0',
                borderRadius: '4px',
                boxShadow: '0 8px 6px -6px black',
                marginRight: '10px',
                border: 'none',
              }}
              onClick={() => deleteClick(uniqueId)}>
              {' '}
              Delete
            </button>
          </>
        ),
      },
    ]);

    console.log(dataArr);

    setModalOpen(false);
    setFormData({
      start: moment().format('M-DD-YYYY'),
      end: moment().format('M-DD-YYYY'),
      mode: '',
      val: '',
    });
  };

  const editItem = (e) => {
    e.preventDefault();

    let array2 = dataArr.map((el) => {
      let returnValue = { ...el };

      if (el.id === tempId) {
        returnValue = {
          id: tempId,
          start: formData.start,
          end: formData.end,
          mode: formData.mode,
          val: formData.val,
          action: (
            <>
              {' '}
              <button
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#ff6961',
                  color: 'white',
                  cursor: 'pointer',
                  border: '0',
                  borderRadius: '4px',
                  boxShadow: '0 8px 6px -6px black',
                  marginRight: '10px',
                  border: 'none',
                }}
                onClick={() => editClick(tempId)}>
                Edit
              </button>{' '}
              <button
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#ff6961',
                  color: 'white',
                  cursor: 'pointer',
                  border: '0',
                  borderRadius: '4px',
                  boxShadow: '0 8px 6px -6px black',
                  marginRight: '10px',
                  border: 'none',
                }}
                onClick={() => deleteClick(tempId)}>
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
      start: moment().format('M-DD-YYYY'),
      end: moment().format('M-DD-YYYY'),
      mode: '',
      val: '',
    });
  };

  return (
    <div className="table">
      <DataTable
        pointerOnHover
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

      <div class="icon icon__danger">
        <div class="tooltip tooltip__dang">Add new details</div>
        <span onClick={() => setModalOpen(true)}>
          <i
            style={{ boxShadow: '3px 3px 5px 6px #ccc', borderRadius: '80px' }}
            className="fas fa-plus-circle"></i>
        </span>
      </div>

      <Modal style={customModalStyles} isOpen={modalOpen} ariaHideApp={false}>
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
              <DatePicker
                selected={new Date(formData.start)}
                className="date-picker"
                name="start"
                onChange={(date) => handleStartChange(date)}
              />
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
              <DatePicker
                selected={new Date(formData.end)}
                className="date-picker"
                name="end"
                onChange={(date) => handleEndChange(date)}
              />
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
                type="text"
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
      </Modal>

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
                Start Date{' '}
              </label>
              <DatePicker
                selected={new Date(formData.start)}
                className="date-picker"
                name="start"
                onChange={(date) => handleStartChange(date)}
              />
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
              <DatePicker
                selected={new Date(formData.end)}
                className="date-picker"
                name="end"
                onChange={(date) => handleEndChange(date)}
              />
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
                type="text"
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
      </Modal>
    </div>
  );
};

export default ConfigTable;
