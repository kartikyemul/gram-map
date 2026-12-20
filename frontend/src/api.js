const API_URL = "http://localhost:8080/api";

export async function getData(path) {
  const response = await fetch(API_URL + path);
  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }
  return response.json();
}

export async function postData(path, body) {
  return sendJson("POST", path, body);
}

export async function patchData(path, body) {
  return sendJson("PATCH", path, body);
}

async function sendJson(method, path, body) {
  const response = await fetch(API_URL + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }
  return response.json();
}
