import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./usersSlice";
import UserForm from "../../components/UserForm";

const UsersList = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);

  const [editUserId, setEditUserId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    lname: "",
    email: "",
    gender: "",
    mobile: "",
    country: "",
    designation: "",
  });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    editUserId
      ? dispatch(updateUser({ id: editUserId, userData: formData }))
      : dispatch(createUser(formData));

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      lname: "",
      email: "",
      gender: "",
      mobile: "",
      country: "",
      designation: "",
    });
    setEditUserId(null);
  };

  const handleEdit = (user) => {
    setFormData(user);
    setEditUserId(user.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Employee Management (Redux Toolkit CRUD)</h3>

      <UserForm
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        editUserId={editUserId}
      />

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Mobile</th>
            <th>Country</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name} {u.lname}</td>
              <td>{u.email}</td>
              <td>{u.gender}</td>
              <td>{u.mobile}</td>
              <td>{u.country}</td>
              <td>{u.designation}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(u)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => dispatch(deleteUser(u.id))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersList;
