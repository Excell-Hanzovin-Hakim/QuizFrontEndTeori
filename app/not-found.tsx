"use client"; // <--- INI WAJIB ADA untuk react-bootstrap

import Link from "next/link";
import { Container, Card, Button } from "react-bootstrap";

export default function NotFound() {
  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="text-center shadow p-4" style={{ maxWidth: "500px" }}>
        <Card.Body>
          <h1 className="display-1 fw-bold text-danger">404</h1>
          <h2 className="mb-3">Halaman Tidak Ditemukan</h2>
          <p className="text-muted mb-4">
            Maaf, halaman yang kamu cari sepertinya sudah hilang atau salah alamat.
          </p>
          <Link href="/" passHref>
            <Button variant="primary">Kembali ke Home</Button>
          </Link>
        </Card.Body>
      </Card>
    </Container>
  );
}