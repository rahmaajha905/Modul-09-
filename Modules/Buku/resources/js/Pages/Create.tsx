
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        judul: '',
        penulis: '',
        penerbit: '',
        kategori: '',
        stok: 0,
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        post('/bukus');
    }

    return (
        <>
            <Head title="Tambah Buku" />

            <div className="min-h-screen bg-gray-100 p-8">
                <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow">
                    <h1 className="mb-6 text-2xl font-bold">
                        Tambah Buku
                    </h1>

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="mb-1 block">Judul Buku</label>
                            <input
                                type="text"
                                value={data.judul}
                                onChange={(e) => setData('judul', e.target.value)}
                                className="w-full rounded-lg border p-3"
                            />
                            {errors.judul && (
                                <p className="text-sm text-red-600">{errors.judul}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block">Penulis</label>
                            <input
                                type="text"
                                value={data.penulis}
                                onChange={(e) => setData('penulis', e.target.value)}
                                className="w-full rounded-lg border p-3"
                            />
                            {errors.penulis && (
                                <p className="text-sm text-red-600">{errors.penulis}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block">Penerbit</label>
                            <input
                                type="text"
                                value={data.penerbit}
                                onChange={(e) => setData('penerbit', e.target.value)}
                                className="w-full rounded-lg border p-3"
                            />
                            {errors.penerbit && (
                                <p className="text-sm text-red-600">{errors.penerbit}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block">Kategori</label>
                            <input
                                type="text"
                                value={data.kategori}
                                onChange={(e) => setData('kategori', e.target.value)}
                                className="w-full rounded-lg border p-3"
                            />
                            {errors.kategori && (
                                <p className="text-sm text-red-600">{errors.kategori}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block">Stok</label>
                            <input
                                type="number"
                                min="0"
                                value={data.stok}
                                onChange={(e) => setData('stok', Number(e.target.value))}
                                className="w-full rounded-lg border p-3"
                            />
                            {errors.stok && (
                                <p className="text-sm text-red-600">{errors.stok}</p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <Link
                                href="/bukus"
                                className="rounded-lg border px-4 py-2"
                            >
                                Batal
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Buku'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
