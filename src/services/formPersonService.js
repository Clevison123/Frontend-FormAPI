const API_BASE_URL = "https://backend-formapi.onrender.com/api/FormPerson";

// CREATE
export async function createPerson(person) {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  });

  if (!response.ok) throw new Error("Erro ao cadastrar");
  return await response.json();
}

// GET ALL
export async function getAllPeople() {
  const response = await fetch(API_BASE_URL);

  if (!response.ok) throw new Error("Erro ao buscar");
  return await response.json();
}

// GET BY ID
export async function getPersonById(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`);

  if (!response.ok) throw new Error("Erro ao buscar usuário");
  return await response.json();
}

// UPDATE
export async function updatePerson(id, person) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  });

  if (!response.ok) throw new Error("Erro ao atualizar");
  return await response.json();
}

// DELETE
export async function deletePerson(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE" 
  });

  if (!response.ok) throw new Error("Erro ao deletar");

  return;
}