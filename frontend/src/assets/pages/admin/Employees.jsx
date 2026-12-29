import React, { use, useEffect, useState } from "react";
import { api } from "../../../api/api";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";
import EditModal from "../../components/EditEmployeeModal";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/api/auth/employees");
      console.log(response?.data?.data);

      setEmployees(response?.data?.data);
    } catch (error) {
      error.response?.data?.message || error.message;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const onDelete = () => {
    Swal.fire({
      title: "Do you want to Delete this entry?",
      icon: "warning",
      text: "You are about to delete this entry",
      confirmButtonColor: "red",
      confirmButtonText: "Yes",
      showCancelButton: true,
    });
  };

  const openEditModal = () => {
    setIsOpen((isOpen) => !isOpen);
  };

  return (
    <div>
      {/* <h1>Hello</h1>
      {employees.map((employee) => {
        return <p key={employee.id}>{employee.fullName}</p>;
      })} */}

      <div>
        <EditModal OnClose={() => setIsOpen((isOpen) => !isOpen)} isOpen={isOpen} />
        <table className="table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees?.length > 0 ? (
              employees?.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.fullName}</td>
                  <td>{employee.username}</td>
                  <td>{employee.email}</td>
                  <td>
                    <span className="flex gap-5">
                      <FaEdit onClick={() => openEditModal()}/>
                      <MdDelete onClick={() => onDelete()} />
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td>No Employees Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Employees;
