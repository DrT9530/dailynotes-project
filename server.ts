// server.ts
import { getNotes, addNoteService, deleteNoteService, updateNoteService } from "./note.service.ts";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    // Handle CORS preflight
    if (req.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (url.pathname === "/api/notes") {
      // GET - Ambil semua catatan
      if (req.method === "GET") {
        const notes = await getNotes();
        return Response.json(notes, { headers });
      }

      // POST - Tambah catatan baru
      // POST - Tambah catatan baru
      if (req.method === "POST") {
        // Beritahu TypeScript bahwa body memiliki property 'content' bertipe string
        const body = (await req.json()) as { content: string }; 
        const newNote = await addNoteService(body.content);
        return Response.json(newNote, { status: 201, headers });
      }
    }

    // Ekstrak ID dari URL untuk PUT dan DELETE (contoh: /api/notes/1)
    const idMatch = url.pathname.match(/^\/api\/notes\/(\d+)$/);
    
    // Pastikan idMatch tidak null DAN idMatch[1] tidak undefined
    if (idMatch && idMatch[1]) { 
      const id = parseInt(idMatch[1]);

      // PUT - Update catatan
      if (req.method === "PUT") {
        // Tegaskan tipe body di sini juga
        const body = (await req.json()) as { content: string };
        const success = await updateNoteService(id, body.content);
        if (success) return Response.json({ message: "Updated" }, { headers });
        return Response.json({ error: "Not found" }, { status: 404, headers });
      }

      // DELETE - Hapus catatan
      if (req.method === "DELETE") {
        const success = await deleteNoteService(id);
        if (success) return Response.json({ message: "Deleted" }, { headers });
        return Response.json({ error: "Not found" }, { status: 404, headers });
      }
    }

    return new Response("Not Found", { status: 404, headers });
  },
});

console.log("🚀 Server API berjalan di http://localhost:3000");