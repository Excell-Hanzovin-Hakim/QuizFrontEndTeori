import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// DELETE: Hapus mahasiswa berdasarkan ID
export async function DELETE(
  request: Request,
  // Di Next.js 15, params harus berupa Promise
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // Kita tunggu (await) dulu ID-nya

    // Cek dulu apakah data ada (opsional, tapi bagus untuk debug)
    const existingUser = await prisma.mahasiswa.findUnique({
      where: { id },
    });

    if (!existingUser) {
      return NextResponse.json(
        { error: "Mahasiswa tidak ditemukan" },
        { status: 404 }
      );
    }

    // Proses Hapus
    await prisma.mahasiswa.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Berhasil dihapus" });
  } catch (error) {
    console.error("Error saat menghapus:", error);
    return NextResponse.json(
      { error: "Gagal menghapus data dari database" },
      { status: 500 }
    );
  }
}

// GET: Ambil detail 1 mahasiswa (Untuk halaman detail)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const mahasiswa = await prisma.mahasiswa.findUnique({
      where: { id },
    });

    if (!mahasiswa) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(mahasiswa);
  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}