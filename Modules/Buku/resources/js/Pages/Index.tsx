import { Head, Link, router } from '@inertiajs/react';

interface Buku {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    kategori: string;
    stok: number;
}

interface Props {
    bukus: Buku[];
}

export default function Index({ bukus }: Props) {
    function hapusBuku(id: number) {
        if (confirm('Yakin ingin menghapus buku ini?')) {
            router.delete(`/bukus/${id}`);
        }
    }

    return (
        <>
            <Head title="Data Buku" />

            <div className="min-h-screen bg-gray-100 p-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                Data Buku
                            </h1>
                            <p className="text-gray-600">
                                Kelola koleksi buku SiPustaka
                            </p>
                        </div>

                        <Link
                            href="/bukus/create"
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            + Tambah Buku
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="w-full text-left">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="p-4">No</th>
                                    <th className="p-4">Judul</th>
                                    <th className="p-4">Penulis</th>
                                    <th className="p-4">Penerbit</th>
                                    <th className="p-4">Kategori</th>
                                    <th className="p-4">Stok</th>
                                    <th className="p-4">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {bukus.length > 0 ? (
                                    bukus.map((buku, index) => (
                                        <tr key={buku.id} className="border-t">
                                            <td className="p-4">{index + 1}</td>
                                            <td className="p-4">{buku.judul}</td>
                                            <td className="p-4">{buku.penulis}</td>
                                            <td className="p-4">{buku.penerbit}</td>
                                            <td className="p-4">{buku.kategori}</td>
                                            <td className="p-4">{buku.stok}</td>
                                            <td className="space-x-2 p-4">
                                                <Link
                                                    href={`/bukus/${buku.id}/edit`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => hapusBuku(buku.id)}
                                                    className="text-red-600 hover:underline"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="p-6 text-center text-gray-500"
                                        >
                                            Belum ada data buku.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}
