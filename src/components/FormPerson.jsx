import { useEffect, useState } from "react";
import {
  createPerson,
  getAllPeople,
  deletePerson,
  updatePerson,
} from "../services/formPersonService";

import PersonForm from "./PersonForm";
import PersonList from "./PersonList";

const initialForm = {
  id: null,
  name: "",
  email: "",
  phone: "",
  address: "",
};

function FormPerson() {
  const [form, setForm] = useState(initialForm);
  const [people, setPeople] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = width <= 480;
  const isTablet = width > 480 && width <= 768;

  const pageStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: isMobile ? "10px" : "20px",
    fontFamily: "Arial",
    background: "#f9fafb",
    minHeight: "100%",
  };

  const headerStyle = {
    marginBottom: "20px",
    textAlign: isMobile ? "center" : "left",
  };

  const titleStyle = {
    fontSize: isMobile ? "22px" : "28px",
    margin: 0,
    color: "#111827",
  };

  const subtitleStyle = {
    fontSize: isMobile ? "12px" : "14px",
    color: "#6b7280",
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setIsEditing(false);
  };

  const loadPeople = async () => {
    try {
      setLoading(true);
      const data = await getAllPeople();
      setPeople(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPeople();
  }, []);

  const handleSubmit = async () => {
    try {
      if (isEditing) {
        await updatePerson(form.id, form);
      } else {
        await createPerson(form);
      }

      resetForm();
      await loadPeople();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    await deletePerson(id);
    setPeople((prev) => prev.filter((p) => p.id !== id));
  };

  const handleEdit = (person) => {
    setForm(person);
    setIsEditing(true);
  };

  return (
    <div style={pageStyle}>
      
      <header style={headerStyle}>
        <h1 style={titleStyle}>Simple CRUD System</h1>
      </header>

      <section style={{ marginBottom: "20px" }}>
        <PersonForm
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          isEditing={isEditing}
          isMobile={isMobile}
        />
      </section>

      <section>
        <PersonList
          people={people}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isMobile={isMobile}
        />
      </section>

    </div>
  );
}

export default FormPerson;