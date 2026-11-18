
import { Head, Link } from '@inertiajs/react';

interface Buku {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    kategori: string;
    stok: number;
}

interface Props {
    buku: Buku;
}

export default function Show({ buku }: Props) {
    return (
        <>
            <Head title="Detail Buku" />

            <div className="min-h-screen bg-gray-100 p-8">
                <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow">
                    <h1 className="mb-6 text-2xl font-bold">
                        Detail Buku
                    </h1>

                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-500">Judul Buku</p>
                            <p className="font-semibold">{buku.judul}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Penulis</p>
                            <p className="font-semibold">{buku.penulis}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Penerbit</p>
                            <p className="font-semibold">{buku.penerbit}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Kategori</p>
                            <p className="font-semibold">{buku.kategori}</p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Stok</p>
                            <p className="font-semibold">{buku.stok}</p>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <Link
                            href="/bukus"
                            className="rounded-lg border px-4 py-2"
                        >
                            Kembali
                        </Link>

                        <Link
                            href={`/bukus/${buku.id}/edit`}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Edit Buku
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
