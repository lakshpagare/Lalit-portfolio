import React, { useState } from "react";

const FormValidation = () => {
  const [userData, setUserData] = useState({
    Fname: "",
    Lname: "",
    Email: "",
    Salari: "",
  });
  const handleChange = (e) => {
    setUserData();
  };
  return (
    <div>
      <form action="">
        <div>
          <label> Enter First Name :</label>
          <input
            type="text"
            placeholder="Enter Your First Name"
            value={userData.Fname}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <br />
        <div>
          <label> Enter Last Name :</label>
          <input
            type="text"
            placeholder="Enter Your Last Name"
            value={userData.Lname}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <br />
        <div>
          <label> Enter Email :</label>
          <input
            type="text"
            placeholder="Enter Your Email"
            value={userData.Email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <br />
        <div>
          <label> Enter Salary :</label>
          <input
            type="text"
            placeholder="Enter Your Salari"
            value={userData.Salari}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <br />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default FormValidation;
