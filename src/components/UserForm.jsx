import React from "react";

const UserForm = ({
  formData,
  setFormData,
  handleSubmit,
  editUserId,
}) => {
  return (
    <div className="card p-3 mb-4">
      <h5 className="mb-3">
        {editUserId ? "Edit User" : "Add User"}
      </h5>

      <form onSubmit={handleSubmit}>
        <div className="row mb-2">
          <div className="col">
            <input
              className="form-control"
              placeholder="First Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              placeholder="Last Name"
              value={formData.lname}
              onChange={(e) =>
                setFormData({ ...formData, lname: e.target.value })
              }
              required
            />
          </div>
        </div>

        <div className="row mb-2">
          <div className="col">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              placeholder="Mobile"
              value={formData.mobile}
              onChange={(e) =>
                setFormData({ ...formData, mobile: e.target.value })
              }
            />
          </div>
        </div>

        <div className="row mb-2">
          <div className="col">
            <select
              className="form-select"
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value })
              }
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="col">
            <select
              className="form-select"
              value={formData.country}
              onChange={(e) =>
                setFormData({ ...formData, country: e.target.value })
              }
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Designation"
            value={formData.designation}
            onChange={(e) =>
              setFormData({
                ...formData,
                designation: e.target.value,
              })
            }
          />
        </div>

        <button className="btn btn-primary">
          {editUserId ? "Update User" : "Add User"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
