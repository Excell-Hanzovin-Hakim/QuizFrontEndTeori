import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Get a single student by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const mahasiswa = await prisma.mahasiswa.findUnique({
      where: { id },
    });

    if (!mahasiswa) {
      return NextResponse.json(
        { error: "Mahasiswa not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(mahasiswa, { status: 200 });
  } catch (error) {
    console.error("Error fetching mahasiswa:", error);
    return NextResponse.json(
      { error: "Failed to fetch mahasiswa" },
      { status: 500 }
    );
  }
}

// PUT: Update a student
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { nama, nim, isHadir } = body;

    if (!nama || !nim) {
      return NextResponse.json(
        { error: "Nama and NIM are required" },
        { status: 400 }
      );
    }

    const mahasiswa = await prisma.mahasiswa.update({
      where: { id },
      data: {
        nama,
        nim,
        isHadir: isHadir ?? false,
      },
    });

    return NextResponse.json(mahasiswa, { status: 200 });
  } catch (error) {
    console.error("Error updating mahasiswa:", error);
    return NextResponse.json(
      { error: "Failed to update mahasiswa" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a student by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.mahasiswa.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Mahasiswa deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting mahasiswa:", error);
    return NextResponse.json(
      { error: "Failed to delete mahasiswa" },
      { status: 500 }
    );
  }
}
