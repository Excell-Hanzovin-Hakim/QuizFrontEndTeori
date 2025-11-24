"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Container, Card, Form, Button, Table, Alert, Spinner } from "react-bootstrap";

interface Mahasiswa {
  id: string;
  nama: string;
  nim: string;
  isHadir: boolean;
}

export default function MahasiswaList() {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [data, setData] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(true);

  // Ambil data saat halaman dibuka
  const fetchData = async () => {
    try {
      const res = await fetch("/api/mahasiswa");
      const result = await res.json();
      if (Array.isArray(result)) {
        setData(result);
      } else {
        setData([]);
      }
    } catch (err) {
      console.error("Gagal ambil data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Tambah Data
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama || !nim) return alert("Nama dan NIM wajib diisi!");

    try {
      const response = await fetch("/api/mahasiswa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, nim }),
      });

      if (response.ok) {
        setNama("");
        setNim("");
        fetchData(); // Refresh data
        alert("Berhasil menambahkan mahasiswa!");
      } else {
        alert("Gagal menyimpan data.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container className="mt-5">
      <h2 className="mb-4 fw-bold">Daftar Mahasiswa</h2>

      {/* Form Input */}
      <Card className="mb-4 shadow-sm">
        <Card.Header className="bg-primary text-white">Tambah Mahasiswa Baru</Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nama Lengkap</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Masukkan Nama" 
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>NIM</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Masukkan NIM" 
                value={nim}
                onChange={(e) => setNim(e.target.value)}
              />
            </Form.Group>
            <Button variant="success" type="submit">
              + Simpan Data
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* Tabel Data */}
      <Card className="shadow-sm">
        <Card.Body>
          {loading ? (
            <div className="text-center p-3">
              <Spinner animation="border" variant="primary" />
            </div>
          ) : data.length === 0 ? (
            <Alert variant="info" className="text-center">Belum ada data mahasiswa.</Alert>
          ) : (
            <Table striped hover responsive>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>NIM</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.map((mhs) => (
                  <tr key={mhs.id}>
                    <td className="align-middle">{mhs.nama}</td>
                    <td className="align-middle">{mhs.nim}</td>
                    <td className="align-middle">
                      <span className={`badge ${mhs.isHadir ? 'bg-success' : 'bg-danger'}`}>
                        {mhs.isHadir ? "Hadir" : "Tidak Hadir"}
                      </span>
                    </td>
                    <td>
                      <Link href={`/mahasiswa/${mhs.id}`} passHref>
                        <Button variant="outline-primary" size="sm">Lihat Detail</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}