"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Form, Button, Card, Container } from "react-bootstrap";
import Link from "next/link";

interface Student {
  id: string;
  nama: string;
  nim: string;
  isHadir: boolean;
}

export default function EditStudent() {
  const params = useParams();
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [isAttending, setIsAttending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      const id = params.id as string;
      try {
        const response = await fetch(`/api/mahasiswa/${id}`);
        if (response.ok) {
          const data = await response.json();
          setStudent(data);
          setName(data.nama);
          setNim(data.nim);
          setIsAttending(data.isHadir);
        } else {
          setStudent(null);
        }
      } catch (error) {
        console.error("Error fetching student:", error);
        setStudent(null);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchStudent();
    }
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && nim.trim() && student) {
      setSaving(true);
      try {
        const response = await fetch(`/api/mahasiswa/${student.id}`, {
          method: "PUT",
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
          router.push(`/mahasiswa/${student.id}`);
        } else {
          console.error("Failed to update student");
          alert("Gagal mengupdate mahasiswa. Silakan coba lagi.");
        }
      } catch (error) {
        console.error("Error updating student:", error);
        alert("Terjadi kesalahan saat mengupdate mahasiswa.");
      } finally {
        setSaving(false);
      }
    }
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <Card>
          <Card.Body>
            <p>Loading...</p>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  if (!student) {
    return (
      <Container className="mt-4">
        <Card>
          <Card.Body>
            <p>Data mahasiswa tidak ditemukan.</p>
            <Link href="/">
              <Button variant="primary">Back</Button>
            </Link>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header>
          <h3>Edit Mahasiswa</h3>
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

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </Button>
              <Link href={`/mahasiswa/${student.id}`}>
                <Button variant="secondary">Cancel</Button>
              </Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
