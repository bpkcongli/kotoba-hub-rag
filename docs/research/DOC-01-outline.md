# Outline laporan tugas akhir untuk DOC-01

Tanggal keputusan: 29 Desember 2026 (Asia/Jakarta).
Sumber: outline yang ditetapkan peneliti pada percakapan persiapan DOC-01.
Status: acuan struktur untuk penulisan berikutnya; isi bab belum ditulis pada
TOOLS-TA-02. Dokumen ini menggantikan struktur draf Bab IV tanggal 1 Desember
2026 sebagai acuan heading berikutnya, tanpa mengubah draf historis tersebut.

## BAB III METODE PENELITIAN

### 3.1 Jenis Penelitian

### 3.2 Tahapan Penelitian

## BAB IV PEMBAHASAN

### 4.1 Implementasi Algoritma RAG

#### 4.1.1 Dataset

#### 4.1.2 Implementasi Chunking, Embedding, dan Indexing

#### 4.1.3 Implementasi Mode LLM-only

#### 4.1.4 Implementasi Single-Stage RAG

#### 4.1.5 Implementasi Adaptive/Multi-Stage RAG (mode Fast Path dan Deep Path)

### 4.2 Pengujian Algoritma (Pengujian Adaptive/Multi-Stage RAG)

### 4.3 Analisis Hasil Pengujian

#### 4.3.1 Analisis Kualitas Retrieval

#### 4.3.2 Analisis Kualitas Keluaran Model Generatif

#### 4.3.3 Analisis Kesesuaian Personalisasi Pembelajaran

#### 4.3.4 Analisis Routing dan Kontribusi Deep Path

#### 4.3.5 Analisis Latensi, Token, Biaya, dan Reliabilitas

#### 4.3.6 Analisis Statistik Perbandingan Ketiga Mode

#### 4.3.7 Pembahasan Ketercapaian Tujuan Penelitian

#### 4.3.8 Keterbatasan Penelitian

## BAB V KESIMPULAN DAN SARAN

### 5.1 Kesimpulan

### 5.2 Saran

## Catatan pelaksanaan penulisan

Catatan ini adalah panduan kerja, bukan tambahan heading untuk naskah TA.
Bab III merangkum metode aktual dan tahapannya pada 3.1/3.2; rincian protokol
dapat dijelaskan dalam subbab tersebut atau lampiran. Penomoran lama dalam
baseline TA tetap menjadi lokasi sumber historis, bukan struktur naskah baru.
Heading baru tidak ditambahkan tanpa arahan peneliti.

- Acuan metode: [RES-01](RES-01-protocol.md), amendemen RES-02/RES-03, serta
  [keputusan final EXP-02](EXP-02-final-decisions.md) dan manifest frozen.
- Acuan pelaksanaan: laporan implementasi terkait dan
  [penutupan EXP-03](EXP-03-closure.md). Pisahkan corpus pengetahuan,
  dataset pilot/main, parent/child, actual attempt, dan repetition.
- Acuan hasil: [EXP-04](EXP-04-statistical-analysis.md) dan
  [amendemen accounting posisi 1887](EXP-04-retry-1887-accounting-amendment.md).
  Hasil all-attempt, imputasi biaya, dan amendemen dilaporkan dengan cakupannya.
- Subbab 4.3.2/4.3.3 menjelaskan coverage dan NE komponen; komposit Q4/Q3
  tidak mengesahkan semua dimensi individual atau manfaat belajar nyata.
- Subbab 4.3.4 membahas aktivasi, routing, dan hasil yang tersedia. Tanpa
  ablation atau desain kausal, kontribusi DEEP tidak disebut efek kausal.
- Subbab 4.3.6 membedakan perbandingan utama ADAPTIVE-SINGLE_STAGE,
  LLM_ONLY sebagai pembanding tambahan, estimasi deskriptif, inferensi yang
  ditahan, dan skenario bersyarat. Q4/Q3 serta populasi pasangan tetap terpisah.
- Subbab 4.3.7 dan Bab V menjawab rumusan masalah berdasarkan hasil,
  termasuk kriteria NOT_MET dan NE. Hasil negatif tetap dilaporkan.

`thesis-writer` dapat ditugaskan pada Bab III-V secara eksplisit per bagian.
Penulis tidak memiliki ownership analisis/protokol atau bagian lain secara
otomatis. `research-evaluator` membantu pemeriksaan bukti/metode; reviewer
tetap read-only. Validasi akhir naskah dilakukan peneliti. Task persiapan
ini tidak mengotorisasi penulisan bab, reanalisis, atau eksperimen baru.
