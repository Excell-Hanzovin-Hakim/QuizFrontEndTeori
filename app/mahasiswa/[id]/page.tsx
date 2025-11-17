"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, Container, Button } from "react-bootstrap";
import Link from "next/link";

interface Student {
  id: string;
  nama: string;
  nim: string;
  isHadir: boolean;
}

export default function StudentDetail() {
  const params = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      const id = params.id as string;
      try {
        const response = await fetch(`/api/mahasiswa/${id}`);
        if (response.ok) {
          const data = await response.json();
          setStudent(data);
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
          <h3>Detail Mahasiswa</h3>
        </Card.Header>
        <Card.Body>
          <div className="mb-3">
            <strong>Name:</strong> {student.nama}
          </div>
          <div className="mb-3">
            <strong>NIM:</strong> {student.nim}
          </div>
          <div className="mb-3">
            <strong>Status:</strong> {student.isHadir ? "Hadir" : "Tidak Hadir"}
          </div>
          <div className="d-flex gap-2">
            <Link href="/">
              <Button variant="primary">Back</Button>
            </Link>
            <Link href={`/mahasiswa/${student.id}/edit`}>
              <Button variant="warning">Edit</Button>
            </Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
