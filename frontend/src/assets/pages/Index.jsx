import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const Index = () => {
  const [form, setForm] = useState({
    username: "",
    // lastName: "",
    // email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // useEffect(() => {
  //   async function fetchData() {
  //     try {
  //       const response = await axios.get(`http://localhost:3000/api/users`);
  //       const data = response.data

  //       console.log(`FETCh`,data)
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   }
  //   fetchData()
  // },[]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`http://localhost:3000/api/users`, {
        username : form.username,
        password : form.password
      });
        Swal.fire({
          icon : "success",
          title : "Registration Successfull",
          text : `User ${form.username} successfully registered`
        })

      setForm({
        username : '',
        password : ''
      })

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>INDEX</h1>

      <form onSubmit={handleSubmit}>
        {/* <label htmlFor="firstName">FirstName</label>
        <input
          type="text"
          onChange={handleChange}
          name="firstName"
          value={form.firstName}
        ></input>
        <label htmlFor="lastName">lastName</label>
        <input
          type="text"
          onChange={handleChange}
          name="lastName"
          value={form.lastName}
        ></input>
        <label htmlFor="email">email</label>
        <input
          type="text"
          onChange={handleChange}
          name="email"
          value={form.email}
        ></input> */}
         <label htmlFor="username">Username</label>
        <input
          type="text"
          onChange={handleChange}
          name="username"
          value={form.username}
        ></input>
        <label htmlFor="password">password</label>
        <input
          type="password"
          onChange={handleChange}
          name="password"
          value={form.password}
        ></input>

        <button className="btn" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Index;
