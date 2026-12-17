-- JS-28 (spesifikasi P-1 sampai P-12, P-37): kode latihan dan sesi latihan, tanpa data pemain.
-- Hanya menambah tabel, sehingga Worker v1.3 tetap berjalan di atasnya bila rilis dikembalikan.
CREATE TABLE latihan (
  id TEXT PRIMARY KEY,
  kode TEXT NOT NULL,
  pemilik_id TEXT NOT NULL REFERENCES pengguna(id),
  label TEXT NOT NULL,
  paket_id TEXT NOT NULL REFERENCES paket(id),
  batas_harian INTEGER NOT NULL,
  dibuat_pada INTEGER NOT NULL,
  berlaku_sampai INTEGER NOT NULL,
  dicabut_pada INTEGER
);
CREATE UNIQUE INDEX latihan_kode_belum_dicabut ON latihan(kode) WHERE dicabut_pada IS NULL;
CREATE INDEX latihan_pemilik ON latihan(pemilik_id, berlaku_sampai);

CREATE TABLE latihan_sesi (
  id TEXT PRIMARY KEY,
  latihan_id TEXT NOT NULL REFERENCES latihan(id) ON DELETE CASCADE,
  do_id TEXT NOT NULL,
  durasi_menit INTEGER NOT NULL,
  dibuat_pada INTEGER NOT NULL,
  hari TEXT NOT NULL,
  selesai_pada INTEGER,
  ditutup_pada INTEGER,
  pemakaian_json TEXT
);
CREATE INDEX latihan_sesi_hari ON latihan_sesi(hari);
CREATE INDEX latihan_sesi_kode_hari ON latihan_sesi(latihan_id, hari);
CREATE INDEX latihan_sesi_aktif ON latihan_sesi(ditutup_pada, dibuat_pada);
