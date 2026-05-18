import UserCard from "./UserCard";

export default function UserList({ users, refresh }) {
  return (
    <div className="grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} refresh={refresh} />
      ))}
    </div>
  );
}