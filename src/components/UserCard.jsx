import { deleteUser } from "../api";

export default function UserCard({ user, refresh }) {
  const handleDelete = async () => {
    await deleteUser(user.id);
    refresh();
  };

  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.role}</p>
      <p>{user.company}</p>
      <p>{user.website}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}