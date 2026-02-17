import React, { useState, useEffect } from "react";
import Table from 'react-bootstrap/Table';
import './CRUD.css';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';






const CRUD = () => {
  const [data, setdata] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [name, setname] = useState("");
  const [age, setage] = useState("");
  const [isActive, setisActive] = useState(0);

  const [editId, seteditId] = useState("");
  const [editname, seteditname] = useState("");
  const [editage, seteditage] = useState("");
  const [editisActive, seteditisActive] = useState(0);

  const handleEdit = (id) => {
    // alert(id)
    handleShow();
    axios.get("http://localhost:5126/api/Employee/" + id)
      .then((res) => {
        seteditId(res.data.id);
        seteditname(res.data.name);
        seteditage(res.data.age);
        seteditisActive(res.data.isActive);
      })
      .catch((err) => {
        console.log(err);
      })
  }

  const handleCheckboxChange = (e) => {
    setisActive(e.target.checked ? 1 : 0);
  }

  const handleEditCheckboxChange = (e) => {
    seteditisActive(e.target.checked ? 1 : 0);
  }

  const handleSubmit = () => {
    // Input validation
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!age || isNaN(age) || age <= 0) {
      toast.error("Please enter a valid age");
      return;
    }

    axios.post("http://localhost:5126/api/Employee", {
      name: name,
      age: age,
      isActive: isActive
    })
      .then((res) => {
        getdata();
        console.log(res);
        clear();
        toast.success("Employee Added Successfully");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to add employee. Please try again.");
      })
  }

  const clear = () => {
    setname("");
    setage("");
    setisActive(0);
    seteditname("");
    seteditage("");
    seteditisActive(0);
    seteditId("");
  }

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      axios.delete("http://localhost:5126/api/Employee/" + id)
        .then((res) => {
          if (res.status === 200) {
            getdata();
            console.log(res);
            toast.success("Employee Deleted Successfully");
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error("Failed to delete employee. Please try again.");
        })
    }
  }

  const handleUpdate = () => {
    // Input validation
    if (!editname.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!editage || isNaN(editage) || editage <= 0) {
      toast.error("Please enter a valid age");
      return;
    }

    axios.put("http://localhost:5126/api/Employee/" + editId, {
      id: editId,
      name: editname,
      age: editage,
      isActive: editisActive
    })
      .then((res) => {
        if (res.status === 200) {
          getdata();
          clear();
          console.log(res);
          toast.success("Employee Updated Successfully");
          handleClose();
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to update employee. Please try again.");
      })
  }


  useEffect(() => {
    getdata();
  }, []);

  const getdata = () => {
    axios.get("http://localhost:5126/api/Employee")
      .then((res) => {
        setdata(res.data);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to load employees. Please refresh the page.");
      })
  }


  return (
    <>
      <ToastContainer />
      <Container>

        <Row className="mt-3">
          <Col>
            <input type="text" placeholder="Enter Name" className="form-control"
              value={name}
              onChange={(e) => setname(e.target.value)}
            ></input>
          </Col>
          <Col>
            <input type="text" placeholder="Enter Age" className="form-control"
              value={age}
              onChange={(e) => setage(e.target.value)}
            ></input>
          </Col>
          <Col>
            <input type="checkbox"
              checked={isActive === 1 ? true : false}
              onChange={(e) => handleCheckboxChange(e)}
              value={isActive}
            ></input>
            <label htmlFor="">Active</label>

          </Col>
          <Col>
            <button className="btn btn-primary" onClick={handleSubmit}>Submit</button>
          </Col>
        </Row>
      </Container>
      <br></br>
      <div className="crud-container">
        <Table className="crud-table">
          <thead>
            <tr>
              <th>#</th>
              {/* <th>ID</th> */}
              <th>Name</th>
              <th>AGE</th>
              <th>ISACTIVE</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>

            {data && data.length > 0 ?
              data.map((item, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    {/* <td>{item.id}</td> */}
                    <td>{item.name}</td>
                    <td>{item.age}</td>
                    <td>{item.isActive}</td>
                    <td colSpan={1}>
                      <button className="btn btn-primary" onClick={() => handleEdit(item.id)}>Edit</button>&nbsp;
                      <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                    </td>
                  </tr>
                )
              })
              : "No Data"}
          </tbody>
        </Table>
      </div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update Employee </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col>
              <input type="text" placeholder="Enter Name" className="form-control"
                value={editname}
                onChange={(e) => seteditname(e.target.value)}
              ></input>
            </Col>
            <Col >
              <input type="text" placeholder="Enter Age" className="form-control"
                value={editage}
                onChange={(e) => seteditage(e.target.value)}
              ></input>
            </Col>
            <Col>
              <input type="checkbox"
                checked={editisActive === 1 ? true : false}
                value={editisActive}
                onChange={(e) => handleEditCheckboxChange(e)}
              ></input>
              <label htmlFor="">Active</label>

            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CRUD;