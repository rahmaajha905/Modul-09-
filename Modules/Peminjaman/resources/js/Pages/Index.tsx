
import { Head, router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

interface User {
    id: number;
    name: string;
}

interface Buku {
    id: number;
    judul: string;
    penulis: string;
    stok: number;
}

interface Peminjaman {
    id: number;
    user: User;
    buku: Buku;
    tanggal_pinjam: string;
    tanggal_kembali: string | null;
    status: string;
    file_bukti: string | null;
}

interface Props {
    peminjamans: Peminjaman[];
    bukus: Buku[];
    users: User[];
}

const formAwal = {
    user_id: '',
    buku_id: '',
    tanggal_pinjam: '',
    tanggal_kembali: '',
    status: 'dipinjam',
};

export default function Index({ peminjamans, bukus, users }: Props) {
    const [tampilForm, setTampilForm] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [pesan, setPesan] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [form, setForm] = useState(formAwal);
    const [fileBukti, setFileBukti] = useState<File | null>(null);

    function bukaFormTambah() {
        setEditId(null);
        setForm(formAwal);
        setFileBukti(null);
        setErrors({});
        setPesan('');
        setTampilForm(true);
    }

    function bukaFormEdit(item: Peminjaman) {
        setEditId(item.id);

        setForm({
            user_id: String(item.user?.id ?? ''),
            buku_id: String(item.buku?.id ?? ''),
            tanggal_pinjam: item.tanggal_pinjam,
            tanggal_kembali: item.tanggal_kembali ?? '',
            status: item.status,
        });

        setFileBukti(null);
        setErrors({});
        setPesan('');
        setTampilForm(true);
    }

    function tutupForm() {
        setTampilForm(false);
        setEditId(null);
        setForm(formAwal);
        setFileBukti(null);
        setErrors({});
    }

    async function simpanPeminjaman(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setLoading(true);
        setPesan('');
        setErrors({});

        const data = new FormData();

        if (users.length > 0 && form.user_id) {
            data.append('user_id', form.user_id);
        }

        data.append('buku_id', form.buku_id);
        data.append('tanggal_pinjam', form.tanggal_pinjam);
        data.append('tanggal_kembali', form.tanggal_kembali);
        data.append('status', form.status);

        if (fileBukti) {
            data.append('file_bukti', fileBukti);
        }

        const sedangEdit = editId !== null;
        const url = sedangEdit
            ? `/peminjaman/${editId}`
            : '/peminjaman';

        if (sedangEdit) {
            data.append('_method', 'PUT');
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>(
                            'meta[name="csrf-token"]'
                        )?.content ?? '',
                },
                body: data,
            });

            const hasil = await response.json();

            if (response.status === 422) {
                setErrors(
                    Object.fromEntries(
                        Object.entries(hasil.errors ?? {}).map(
                            ([key, value]) => [
                                key,
                                Array.isArray(value) ? value[0] : value,
                            ]
                        )
                    ) as Record<string, string>
                );
                return;
            }

            if (!response.ok) {
                throw new Error(hasil.message || 'Gagal menyimpan data.');
            }

            setPesan(
                sedangEdit
                    ? 'Data peminjaman berhasil diperbarui.'
                    : 'Data peminjaman berhasil ditambahkan.'
            );

            tutupForm();

            router.reload({
                only: ['peminjamans'],
            });
        } catch (error) {
            setPesan(
                error instanceof Error
                    ? error.message
                    : 'Terjadi kesalahan.'
            );
        } finally {
            setLoading(false);
        }
    }

    async function hapusPeminjaman(id: number) {
        const yakin = window.confirm(
            'Apakah kamu yakin ingin menghapus peminjaman ini?'
        );

        if (!yakin) return;

        setPesan('');

        try {
            const response = await fetch(`/peminjaman/${id}`, {
                method: 'DELETE',
                headers: {
                    Accept: 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>(
                            'meta[name="csrf-token"]'
                        )?.content ?? '',
                },
            });

            const hasil = await response.json();

            if (!response.ok) {
                throw new Error(hasil.message || 'Gagal menghapus data.');
            }

            setPesan('Data peminjaman berhasil dihapus.');

            router.reload({
                only: ['peminjamans'],
            });
        } catch (error) {
            setPesan(
                error instanceof Error
                    ? error.message
                    : 'Terjadi kesalahan.'
            );
        }
    }

    return (
        <>
            <Head title="Data Peminjaman" />

            <div className="p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Data Peminjaman
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Kelola data peminjaman buku perpustakaan.
                        </p>
                    </div>

                    <button
                        onClick={bukaFormTambah}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        + Tambah Peminjaman
                    </button>
                </div>

                {pesan && (
                    <div className="mb-4 rounded-lg bg-blue-50 p-3 text-blue-700">
                        {pesan}
                    </div>
                )}

                {tampilForm && (
                    <div className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
                        <h2 className="mb-5 text-lg font-semibold">
                            {editId !== null
                                ? 'Edit Peminjaman'
                                : 'Tambah Peminjaman'}
                        </h2>

                        <form
                            onSubmit={simpanPeminjaman}
                            className="space-y-4"
                        >
                            {users.length > 0 && (
                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Anggota
                                    </label>

                                    <select
                                        value={form.user_id}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                user_id: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-lg border p-2"
                                        required
                                    >
                                        <option value="">
                                            Pilih Anggota
                                        </option>

                                        {users.map((user) => (
                                            <option
                                                key={user.id}
                                                value={user.id}
                                            >
                                                {user.name}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.user_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.user_id}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Buku
                                </label>

                                <select
                                    value={form.buku_id}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            buku_id: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border p-2"
                                    required
                                >
                                    <option value="">Pilih Buku</option>

                                    {bukus.map((buku) => (
                                        <option
                                            key={buku.id}
                                            value={buku.id}
                                            disabled={
                                                buku.stok <= 0 &&
                                                String(buku.id) !== form.buku_id
                                            }
                                        >
                                            {buku.judul} - {buku.penulis}
                                            {' '} (Stok: {buku.stok})
                                        </option>
                                    ))}
                                </select>

                                {errors.buku_id && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.buku_id}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Tanggal Pinjam
                                </label>

                                <input
                                    type="date"
                                    value={form.tanggal_pinjam}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            tanggal_pinjam: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border p-2"
                                    required
                                />

                                {errors.tanggal_pinjam && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.tanggal_pinjam}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Tanggal Kembali
                                </label>

                                <input
                                    type="date"
                                    value={form.tanggal_kembali}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            tanggal_kembali: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border p-2"
                                />

                                {errors.tanggal_kembali && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.tanggal_kembali}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Status
                                </label>

                                <select
                                    value={form.status}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            status: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border p-2"
                                    required
                                >
                                    <option value="dipinjam">
                                        Dipinjam
                                    </option>
                                    <option value="dikembalikan">
                                        Dikembalikan
                                    </option>
                                </select>

                                {errors.status && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.status}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    File Bukti (JPG, PNG, PDF maksimal 2 MB)
                                </label>

                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.pdf"
                                    onChange={(e) =>
                                        setFileBukti(
                                            e.target.files?.[0] ?? null
                                        )
                                    }
                                    className="w-full rounded-lg border p-2"
                                />

                                {errors.file_bukti && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.file_bukti}
                                    </p>
                                )}
                            </div>

                            <div className="flex gap-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {loading
                                        ? 'Menyimpan...'
                                        : 'Simpan'}
                                </button>

                                <button
                                    type="button"
                                    onClick={tutupForm}
                                    className="rounded-lg bg-gray-200 px-5 py-2 text-gray-700 hover:bg-gray-300"
                                >
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="p-3">No</th>
                                <th className="p-3">Anggota</th>
                                <th className="p-3">Buku</th>
                                <th className="p-3">Tanggal Pinjam</th>
                                <th className="p-3">Tanggal Kembali</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Bukti</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {peminjamans.length > 0 ? (
                                peminjamans.map((item, index) => (
                                    <tr
                                        key={item.id}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td className="p-3">
                                            {index + 1}
                                        </td>

                                        <td className="p-3">
                                            {item.user?.name ?? '-'}
                                        </td>

                                        <td className="p-3">
                                            {item.buku?.judul ?? '-'}
                                        </td>

                                        <td className="p-3">
                                            {item.tanggal_pinjam}
                                        </td>

                                        <td className="p-3">
                                            {item.tanggal_kembali ?? '-'}
                                        </td>

                                        <td className="p-3">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    item.status === 'dikembalikan'
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="p-3">
                                            {item.file_bukti ? (
                                                <a
                                                    href={`/storage/${item.file_bukti}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Lihat Bukti
                                                </a>
                                            ) : (
                                                '-'
                                            )}
                                        </td>

                                        <td className="p-3">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        bukaFormEdit(item)
                                                    }
                                                    className="rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        hapusPeminjaman(item.id)
                                                    }
                                                    className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="p-6 text-center text-gray-500"
                                    >
                                        Belum ada data peminjaman.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
