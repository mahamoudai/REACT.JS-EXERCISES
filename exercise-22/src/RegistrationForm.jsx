
import { useState } from "react";

function RegistrationForm() {
  // Manage form data using state
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    gender: "",
    agree: false
  });

  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    setSubmittedData(formData);
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <br /><br />

        <label>
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          I agree to the terms and conditions
        </label>

        <br /><br />

        <button type="submit">Register</button>
      </form>

      {submittedData && (
        <div>
          <h2>Submitted Data</h2>
          <p>Username: {submittedData.username}</p>
          <p>Email: {submittedData.email}</p>
          <p>Password: {submittedData.password}</p>
          <p>Gender: {submittedData.gender}</p>
          <p>Agreed: {submittedData.agree ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}

export default RegistrationForm;
