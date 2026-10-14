import axios from "axios";


const GOOGLE_BOOKS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY; 
const BASE_URL = "https://www.googleapis.com/books/v1"

export const api = axios.create({
  baseURL: BASE_URL,
  params: GOOGLE_BOOKS_API_KEY ? { key: GOOGLE_BOOKS_API_KEY } : {},
})