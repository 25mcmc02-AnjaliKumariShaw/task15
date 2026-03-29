import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { getUsers, addUser, deleteUser } from "./components/api";

function App() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  const loadUsers = () => {
    getUsers(page).then(setUsers);
  };

  useEffect(() => {
    loadUsers();
  }, [page]);

  const handleSave = (user) => {
    addUser(user).then(loadUsers);
  };

  const handleDelete = (id) => {
    deleteUser(id).then(loadUsers);
  };

  return (
    <div>
      <h1>CRUD Application</h1>

      <UserForm onSave={handleSave} />
      <UserList users={users} onDelete={handleDelete} />

      <button onClick={() => setPage(page - 1)}>Prev</button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default App;