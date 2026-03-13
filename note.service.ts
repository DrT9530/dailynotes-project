// note.service.ts
import { file, write } from "bun";

const FILE_NAME = "notes.json";

export interface Note {
  id: number;
  timestamp: string;
  content: string;
}

// Helper untuk membaca file JSON
export async function getNotes(): Promise<Note[]> {
  const f = file(FILE_NAME);
  if (!(await f.exists())) {
    await write(FILE_NAME, "[]");
    return [];
  }
  const text = await f.text();
  return text ? JSON.parse(text) : [];
}

// Helper untuk menyimpan ke file JSON
async function saveNotes(notes: Note[]) {
  await write(FILE_NAME, JSON.stringify(notes, null, 2));
}

export async function addNoteService(content: string) {
  const notes = await getNotes();
  const newNote: Note = {
    id: notes.length > 0 ? Math.max(...notes.map((n) => n.id)) + 1 : 1,
    timestamp: new Date().toLocaleString(),
    content,
  };
  notes.push(newNote);
  await saveNotes(notes);
  return newNote;
}

export async function deleteNoteService(id: number): Promise<boolean> {
  let notes = await getNotes();
  const initialLength = notes.length;
  notes = notes.filter((n) => n.id !== id);
  
  if (notes.length === initialLength) return false; // ID tidak ditemukan
  
  await saveNotes(notes);
  return true;
}

export async function updateNoteService(id: number, newContent: string): Promise<boolean> {
  const notes = await getNotes();
  
  // Gunakan .find() daripada mencari index
  const note = notes.find((n) => n.id === id);
  
  if (!note) return false; // Berhenti jika data tidak ditemukan
  
  // Karena sudah dicek di atas, TypeScript tahu 'note' pasti ada nilainya
  note.content = newContent;
  note.timestamp = new Date().toLocaleString(); 
  
  await saveNotes(notes);
  return true;
}