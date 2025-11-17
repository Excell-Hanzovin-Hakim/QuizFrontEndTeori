import { Container, Card, Button } from "react-bootstrap";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container className="mt-5">
      <div className="text-center">
        <Card className="mx-auto" style={{ maxWidth: "500px" }}>
          <Card.Body className="p-5">
            <h1 className="display-1 fw-bold">404</h1>
            <h2 className="mb-3">Halaman Tidak Ditemukan</h2>
            <p className="text-muted mb-4">
              Maaf, halaman yang Anda cari tidak dapat ditemukan.
            </p>
            <Link href="/">
              <Button variant="primary" size="lg">
                Kembali ke Home
              </Button>
            </Link>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}
