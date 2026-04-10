import { useState } from "react";
import API from "../api/axios";

function Register() {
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
    } catch {
      alert("Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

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