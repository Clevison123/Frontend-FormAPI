function PersonList({ people, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <p style={{ textAlign: "center", color: "#666" }}>
        Loading users...
      </p>
    );
  }

  if (!Array.isArray(people) || people.length === 0) {
    return (
      <p style={{ textAlign: "center", color: "#666" }}>
        No users found.
      </p>
    );
  }

  const cardStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    background: "#fff",
    marginBottom: "10px",
    transition: "0.2s",
  };

  const infoStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  const actionsStyle = {
    display: "flex",
    gap: "8px",
  };

  const buttonBase = {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    transition: "0.2s",
  };

  const editBtn = {
    ...buttonBase,
    background: "#2563eb",
    color: "#fff",
  };

  const deleteBtn = {
    ...buttonBase,
    background: "#ef4444",
    color: "#fff",
  };

  return (
    <div style={{ padding: "10px" }}>
      <h2 style={{ marginBottom: "15px" }}>Users</h2>

      {people.map((person) => (
        <div key={person.id} style={cardStyle}>
          
          <div style={infoStyle}>
            <div><strong>Name:</strong> {person.name}</div>
            <div><strong>Email:</strong> {person.email}</div>
            <div><strong>Phone:</strong> {person.phone}</div>
            <div><strong>Address:</strong> {person.address}</div>
          </div>

          <div style={actionsStyle}>
            <button
              style={editBtn}
              onClick={() => onEdit(person)}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#1d4ed8")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "#2563eb")
              }
            >
              Edit
            </button>

            <button
              style={deleteBtn}
              onClick={() => onDelete(person.id)}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#dc2626")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "#ef4444")
              }
            >
              Delete
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}

export default PersonList;