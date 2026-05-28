export const isAuthenticated = () => {
  return localStorage.getItem("user") !== null;
};

export const loginUser = (username) => {
  localStorage.setItem("user", username);
};

export const logoutUser = () => {
  localStorage.removeItem("user");
};