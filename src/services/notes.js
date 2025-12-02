const baseUrl = "http://localhost:3001/notes";

const getAll = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }

  return await response.json();
};

const createNew = async content => {
  const options = {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({content, important: false}),
  };

  const response = await fetch(baseUrl, options);

  if (!response.ok) {
    throw new Error("Failed to create a note");
  }

  return await response.json();
};

const updateNote = async updatedNote => {
  const options = {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(updatedNote),
  };

  const response = await fetch(`${baseUrl}/${updatedNote.id}`, options);

  if (!response.ok) {
    throw new Error("Failed to update a note");
  }

  return await response.json();
};

export default {getAll, createNew, updateNote};
