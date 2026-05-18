import { useEffect, useState } from "react";
import "./App.css";

const API = "https://jsonplaceholder.typicode.com/users";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  const limit = 5;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setUsers(data);
  };

  // Pagination logic
  const start = (page - 1) * limit;
  const paginatedUsers = users
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))
    .slice(start, start + limit);

  const totalPages = Math.ceil(users.length / limit);

  return (
    <div className="admin-container">

      {/* ================= SIDEBAR ================= */}
      <aside className="sidebar">
        <h2>Admin Panel</h2>

        <nav>
          <a href="#">Dashboard</a>
          <a href="#">Users</a>
          <a href="#">Analytics</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="main">

        {/* TOP BAR */}
        <div className="topbar">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="profile">Admin</div>
        </div>

        {/* TABLE */}
        <div className="table-card">
          <h2>User Management</h2>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.company.name}</td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => setSelectedUser(user)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>

      </main>

      {/* ================= MODAL ================= */}
      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>

            <h2>{selectedUser.name}</h2>

            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Phone:</strong> {selectedUser.phone}</p>
            <p><strong>Website:</strong> {selectedUser.website}</p>
            <p><strong>Company:</strong> {selectedUser.company.name}</p>

            <button onClick={() => setSelectedUser(null)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}