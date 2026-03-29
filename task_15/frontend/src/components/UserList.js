export default function UserList({ users, onDelete }) {
  return (
    <div>
      {users.map((u) => (
        <div key={u.id}>
          {u.name} | {u.email} | {u.age}
          <button onClick={() => onDelete(u.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}