import { apiRequest } from "./apiClient";

function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      searchParams.set(key, String(value).trim());
    }
  });
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const taskApi = {
  getAll(filters) {
    return apiRequest(`/tasks${buildQueryString(filters)}`);
  },

  getById(id) {
    return apiRequest(`/tasks/${id}`);
  },

  create(payload) {
    return apiRequest("/tasks", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  update(id, payload) {
    return apiRequest(`/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  remove(id) {
    return apiRequest(`/tasks/${id}`, {
      method: "DELETE",
    });
  },
};
