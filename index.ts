// index.ts
import { getNotes, addNoteService, deleteNoteService, updateNoteService } from "./note.service.ts";

const command = Bun.argv[2];
const value = Bun.argv[3];
const extra = Bun.argv[4];

async function displayNotes() {
  const notes = await getNotes();
  if (notes.length === 0) {
    console.log("📝 Belum ada catatan");
    return;
  }
  console.log("\n--- DAFTAR CATATAN ---");
  notes.forEach((note) => {
    console.log(`${note.id}. [${note.timestamp}] ${note.content}`);
  });
}

if (command === "list" || command === "view") {
  await displayNotes();
} else if (command === "delete") {
  if (!value) {
    console.log("⚠️ Contoh: bun run index.ts delete 1");
  } else {
    const success = await deleteNoteService(parseInt(value));
    if (success) console.log("✅ Catatan berhasil dihapus");
    else console.log("❌ ID Catatan tidak ditemukan");
    await displayNotes();
  }
} else if (command === "update") {
  if (!value || !extra) {
    console.log('⚠️ Contoh: bun run index.ts update 2 "isi baru"');
  } else {
    const success = await updateNoteService(parseInt(value), extra);
    if (success) console.log("✏️ Catatan berhasil diperbarui");
    else console.log("❌ ID Catatan tidak ditemukan");
    await displayNotes();
  }
} else if (command) {
  await addNoteService(command);
  console.log("✅ Catatan berhasil ditambahkan");
  await displayNotes();
} else {
  console.log(`📝 DAILY NOTES - CLI`);
  console.log(` Tambah : bun run index.ts "isi catatan"`);
  console.log(` Lihat  : bun run index.ts list`);
  console.log(` Hapus  : bun run index.ts delete [nomor]`);
  console.log(` Edit   : bun run index.ts update [nomor] "isi baru"`);
}