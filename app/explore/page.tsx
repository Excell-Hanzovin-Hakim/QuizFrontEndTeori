"use client";

import { useState, useEffect } from "react";
import { Card, Container, ListGroup, Spinner } from "react-bootstrap";
import Link from "next/link";

interface University {
  name: string;
  web_pages: string[];
  country: string;
  domains?: string[];
}

export default function ExplorePage() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "http://universities.hipolabs.com/search?country=Indonesia"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch universities");
        }
        const data: University[] = await response.json();
        setUniversities(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchUniversities();
  }, []);

  return (
    <Container className="mt-4">
      <div className="mb-4">
        <h1>Explore Universities</h1>
        <p>Data from Universities API - Indonesia</p>
        <Link href="/" className="btn btn-secondary mb-3">
          Back to Home
        </Link>
      </div>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : error ? (
        <Card>
          <Card.Body>
            <Card.Text className="text-danger">Error: {error}</Card.Text>
          </Card.Body>
        </Card>
      ) : (
        <Card>
          <Card.Header>
            <h3>Universities in Indonesia ({universities.length} universities)</h3>
          </Card.Header>
          <Card.Body>
            <ListGroup>
              {universities.map((university, index) => (
                <ListGroup.Item key={index}>
                  <div>
                    <strong>{university.name}</strong>
                  </div>
                  <div className="text-muted">
                    {university.web_pages && university.web_pages.length > 0 ? (
                      <a
                        href={university.web_pages[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none"
                      >
                        {university.web_pages[0]}
                      </a>
                    ) : (
                      "No website available"
                    )}
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}
