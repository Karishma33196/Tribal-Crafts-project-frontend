import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "ROLE_CUSTOMER",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", data);
      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      let errorMessage = "Registration failed";
      
      if (err.response && err.response.data) {
        if (typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (typeof err.response.data === 'object') {
          // Handle validation errors map
          const errors = Object.values(err.response.data).join("\\n");
          if (errors) errorMessage = errors;
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      alert(errorMessage);
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <h2 style={{ marginBottom: "5px" }}>Create an Account</h2>
        <p style={{ color: "var(--text)", fontSize: "14px" }}>Join the TribalCrafts community today.</p>
      </div>

      <input placeholder="Name" onChange={e => setData({...data, name:e.target.value})}/>
      <input placeholder="Email" onChange={e => setData({...data, email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setData({...data, password:e.target.value})}/>

      <select onChange={e => setData({...data, role:e.target.value})}>
        <option value="ROLE_CUSTOMER">Customer</option>
        <option value="ROLE_ARTISAN">Artisan</option>
      </select>

      <button>Register</button>
    </form>
  );
}

export default Register;