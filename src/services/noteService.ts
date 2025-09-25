// // src/services/noteService.ts
// import axios from 'axios';
// import type {
//   Note,
//   FetchNotesResponse,
//   FetchNotesRequest,
//   CreateNoteRequest,
// } from '../types/note';

// // Базовий URL та заголовки для всіх запитів
// axios.defaults.baseURL = 'https://notehub-public.goit.study/api';
// axios.defaults.headers.common['Authorization'] = `Bearer ${
//   import.meta.env.VITE_NOTEHUB_TOKEN
// }`;
// axios.defaults.headers.common['Content-Type'] = 'application/json';

// // Отримати список нотаток (з пагінацією та пошуком)
// export const fetchNotes = async ({
//   page = 1,
//   perPage = 12,
//   search = '',
// }: FetchNotesRequest): Promise<FetchNotesResponse> => {
//   const res = await axios.get<FetchNotesResponse>('/notes', {
//     params: { page, perPage, search },
//   });
//   return res.data;
// };

// // Створити нову нотатку
// export const createNote = async (data: CreateNoteRequest): Promise<Note> => {
//   const res = await axios.post<Note>('/notes', data);
//   return res.data;
// };

// // Видалити нотатку за ID
// export const deleteNote = async (id: string): Promise<void> => {
//   await axios.delete(`/notes/${id}`);
// };

import axios from 'axios';
import type {
  Note,
  FetchNotesResponse,
  FetchNotesRequest,
  CreateNoteRequest,
} from '../types/note';

// // Базовий URL та заголовки для всіх запитів
axios.defaults.baseURL = 'https://notehub-public.goit.study/api';
axios.defaults.headers.common['Authorization'] = `Bearer ${
  import.meta.env.VITE_NOTEHUB_TOKEN
}`;
axios.defaults.headers.common['Content-Type'] = 'application/json';

// Отримати список нотаток (з пагінацією та пошуком)
export async function fetchNotes({
  page = 1,
  perPage = 12,
  search = '',
}: FetchNotesRequest): Promise<FetchNotesResponse> {
  const { data } = await axios.get<FetchNotesResponse>('/notes', {
    params: { page, perPage, search },
  });
  return data;
}

// Створити нову нотатку
export async function createNote(data: CreateNoteRequest): Promise<Note> {
  const { data: note } = await axios.post<Note>('/notes', data);
  return note;
}

// Видалити нотатку за ID
export async function deleteNote(id: string): Promise<void> {
  await axios.delete(`/notes/${id}`);
}
