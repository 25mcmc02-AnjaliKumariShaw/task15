const BASE_URL = "http://localhost:5000/users";

export const getUsers = (page) =>
  fetch(`${BASE_URL}?page=${page}`).then(res => res.json());

export const addUser = (data) =>
  fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updateUser = (id, data) =>
  fetch(`${BASE_URL}/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deleteUser = (id) =>
  fetch(`${BASE_URL}/delete/${id}`, {
    method: "DELETE",
  });