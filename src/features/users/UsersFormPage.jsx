import { useDispatch } from "react-redux";
import { createUser, updateUser } from "./UsersSlice";
import { useNavigate, useLocation } from "react-router-dom";
import UserForm from "../../components/UserForm";
import { useState } from "react";

const UsersFormPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const editData = location.state;

  const [editUserId, setEditUserId] = useState(editData?.id || null);

  const [formData, setFormData] = useState(
    editData || {
      name: "",
      lname: "",
      email: "",
      gender: "",
      mobile: "",
      country: "",
      designation: "",
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    editUserId
      ? dispatch(updateUser({ id: editUserId, userData: formData }))
      : dispatch(createUser(formData));

    navigate("/table"); // ✅ navigate to table
  };

  return (
    <div className="container mt-4">
      <UserForm
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        editUserId={editUserId}
      />
    </div>
  );
};

export default UsersFormPage;
