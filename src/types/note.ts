// Дозволені значення для тега
export type NoteTag = 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping';

// Основний тип нотатки
export interface Note {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
}

// Відповідь від бекенду для списку нотаток
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

// Параметри для запиту нотаток (пошук + пагінація)
export interface FetchNotesRequest {
  page?: number;
  perPage?: number;
  search?: string;
}

// Дані для створення нової нотатки
export interface CreateNoteRequest {
  title: string;
  content: string;
  tag: NoteTag;
}
