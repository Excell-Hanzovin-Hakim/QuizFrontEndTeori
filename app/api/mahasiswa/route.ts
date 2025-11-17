import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch all students from the database
export async function GET() {
  try {
    const mahasiswa = await prisma.mahasiswa.findMany({
      orderBy: {
        id: "asc",
      },
    });
    return NextResponse.json(mahasiswa, { status: 200 });
  } catch (error) {
    console.error("Error fetching mahasiswa:", error);
    return NextResponse.json(
      { error: "Failed to fetch mahasiswa" },
      { status: 500 }
    );
  }
}

// POST: Create a new student in the database
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nama, nim, isHadir } = body;

    if (!nama || !nim) {
      return NextResponse.json(
        { error: "Nama and NIM are required" },
        { status: 400 }
      );
    }

    const mahasiswa = await prisma.mahasiswa.create({
      data: {
        nama,
        nim,
        isHadir: isHadir ?? false,
      },
    });

    return NextResponse.json(mahasiswa, { status: 201 });
  } catch (error) {
    console.error("Error creating mahasiswa:", error);
    return NextResponse.json(
      { error: "Failed to create mahasiswa" },
      { status: 500 }
    );
  }
}
