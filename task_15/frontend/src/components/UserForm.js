import { useState } from "react";

export default function UserForm({ onSave }) {
  const [user, setUser] = useState({ name: "", email: "", age: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="age" placeholder="Age" onChange={handleChange} />

      <button onClick={() => onSave(user)}>Save</button>
    </div>
  );
}