import axios from "axios";

const BASE_URL = "http://localhost:3000/students";

// create axios instance with auth
const api = axios.create({
  baseURL: BASE_URL,
  auth: {
    username: "admin",
    password: "admin123",
  },
});

// public
export const getStudentById = (id) => api.get(`/${id}`);

// protected (admin)
export const getAllStudents = () => api.get("/");
export const addStudent = (student) => api.post("/", student);
export const updateStudent = (student) => api.put("/", student);
export const deleteStudent = (id) => api.delete(`/${id}`);
