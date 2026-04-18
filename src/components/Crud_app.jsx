import React, { useState } from 'react'

const Crud_app = () => {
  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    number: "",
    designation: "",
    status: "",
  });

  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSave = () => {
    if (!form.name || !form.email) {
      alert("Fill required fields");
      return;
    }

    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = form;
      setUsers(updated);
      setEditIndex(null);
    } else {
      setUsers([...users, form]);
    }

    setForm({
      id: "",
      name: "",
      email: "",
      number: "",
      designation: "",
      status: "",
    });
  };

  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setForm(users[index]);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 sm:p-6 md:p-8">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 mb-6 sm:mb-8">
          User Management
        </h2>

        {/* FORM CARD */}
        <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-4 sm:p-6 mb-8 border border-gray-200">

          <h3 className="text-lg sm:text-xl font-medium mb-4 text-gray-700">
            {editIndex !== null ? "Edit User" : "Add New User"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

            <div>
              <label className="text-sm text-gray-500 mb-1 block">ID</label>
              <input name="id" type="number" value={form.id}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Name</label>
              <input name="name" type="text" value={form.name}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Email</label>
              <input name="email" type="email" value={form.email}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Phone</label>
              <input name="number" type="number" value={form.number}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Designation</label>
              <input name="designation" type="text" value={form.designation}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Status</label>
              <select name="status" value={form.status}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none">

                <option value="">Select Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

          </div>

          {/* Button */}
          <div className="mt-6">
            <button
              onClick={handleSave}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow-md transition"
            >
              {editIndex !== null ? "Update" : "Save"}
            </button>
          </div>

        </div>

        {/* TABLE */}
        <div className="bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">

            <table className="w-full text-xs sm:text-sm">

              <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Designation</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">

                    <td className="p-3">{user.id}</td>
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{user.number}</td>
                    <td className="p-3">{user.designation}</td>

                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === "active"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="p-3 text-center flex flex-col sm:flex-row gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(index)}
                        className="bg-yellow-400 px-3 py-1 rounded-md hover:bg-yellow-500"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Crud_app