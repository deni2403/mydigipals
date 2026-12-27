export interface TeamMember {
  name: string;
  role: string;
}

/**
 * Anggota tim di halaman /about. Bagian "Tim" tersembunyi selama daftar ini kosong.
 * Contoh isi: { name: "Nama Lengkap", role: "Peran di tim" }
 */
export const team: TeamMember[] = [];
