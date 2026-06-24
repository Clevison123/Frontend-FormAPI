function PersonForm({ form, handleChange, handleSubmit, isEditing, isMobile }) {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: isMobile ? "10px" : "15px",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    background: "#fff",
  };

  const inputStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  };

  const buttonStyle = {
  padding: "6px 12px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  background: isEditing ? "#2563eb" : "#16a34a",
  color: "#fff",
  fontSize: "13px",

  width: "fit-content",   
  alignSelf: "center" 
};

  return (
    <div style={containerStyle}>
      <input style={inputStyle} placeholder="Name"
        value={form.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />

      <input style={inputStyle} placeholder="Email"
        value={form.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />

      <input style={inputStyle} placeholder="Phone"
        value={form.phone}
        onChange={(e) => handleChange("phone", e.target.value)}
      />

      <input style={inputStyle} placeholder="Address"
        value={form.address}
        onChange={(e) => handleChange("address", e.target.value)}
      />

      <button
      style={buttonStyle}
      onClick={handleSubmit}
      onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
      onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
      >
      {isEditing ? "Update" : "Save"}
      </button>
    </div>
  );
}

export default PersonForm;