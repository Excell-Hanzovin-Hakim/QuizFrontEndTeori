"use client";

import { useState, useEffect } from "react";
import { Form, Button, ListGroup, Card, Container } from "react-bootstrap";
import Link from "next/link";

interface Student {
  id: string;
  nama: string;
  nim: string;
  isHadir: boolean;
}

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [isAttending, setIsAttending] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch students from API
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch("/api/mahasiswa");
        if (response.ok) {
          const data = await response.json();
          setStudents(data);
        }
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && nim.trim()) {
      try {
        const response = await fetch("/api/mahasiswa", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nama: name.trim(),
            nim: nim.trim(),
            isHadir: isAttending,
          }),
        });

        if (response.ok) {
          const newStudent = await response.json();
          setStudents([...students, newStudent]);
          setName("");
          setNim("");
          setIsAttending(false);
        } else {
          console.error("Failed to create student");
        }
      } catch (error) {
        console.error("Error creating student:", error);
      }
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm("Apakah Anda yakin ingin menghapus mahasiswa ini?")) {
      return;
    }

    try {
      const response = await fetch(`/api/mahasiswa/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Update state using functional update pattern
        setStudents((prev) => prev.filter((student) => student.id !== id));
      } else {
        const errorData = await response.json();
        console.error("Failed to delete student:", errorData);
        alert("Gagal menghapus mahasiswa. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Terjadi kesalahan saat menghapus mahasiswa.");
    }
  };

  return (
    <Container className="mt-4">
      <div className="mb-4">
        <h1>535240085_Excell Hanzovin Hakim</h1>
        <p>Topik Web: Membuat web list absensi mahasiswa dan menampilkan API list universitas</p>
        <Link href="/explore" className="btn btn-outline-primary mb-3">
          API List Universitas
        </Link>
      </div>

      <Card className="mb-4">
        <Card.Header>
          <h3>Tambah Mahasiswa</h3>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masukkan nama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>NIM</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masukkan NIM"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Hadir"
                checked={isAttending}
                onChange={(e) => setIsAttending(e.target.checked)}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Tambah Mahasiswa
            </Button>
          </Form>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header>
          <h3>Daftar Absensi Mahasiswa</h3>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <p className="text-muted">Loading...</p>
          ) : students.length === 0 ? (
            <p className="text-muted">Belum ada mahasiswa yang terdaftar.</p>
          ) : (
            <ListGroup>
              {students.map((student) => (
                <ListGroup.Item
                  key={student.id}
                  className="d-flex justify-content-between align-items-center"
                >
                  <Link
                    href={`/mahasiswa/${student.id}`}
                    style={{ textDecoration: "none", flex: 1 }}
                  >
                    <span>
                      {student.nama} ({student.isHadir ? "Hadir" : "Tidak Hadir"})
                    </span>
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={(e) => handleDelete(student.id, e)}
                  >
                    Hapus
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}
