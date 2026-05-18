import { useState } from "react";
import { createUser } from "../api";

export default function UserForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    bio: "",
    company: "",
    website: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createUser(form);
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="role" placeholder="Role" onChange={handleChange} />
      <input name="bio" placeholder="Bio" onChange={handleChange} />
      <input name="company" placeholder="Company" onChange={handleChange} />
      <input name="website" placeholder="Website" onChange={handleChange} />
      <button type="submit">Add User</button>
    </form>
  );
}