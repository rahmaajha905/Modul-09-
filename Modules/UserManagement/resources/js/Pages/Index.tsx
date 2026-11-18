
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'user';
    created_at: string;
}

interface Props {
    users: User[];
}

const formAwal = {
    name: '',
    email: '',
    password: '',
    role: 'user' as 'admin' | 'user',
};

export default function Index({ users }: Props) {
    const [tampilForm, setTampilForm] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);

    const { data, setData, post, put, processing, errors, reset } =
        useForm(formAwal);

    function tambahUser() {
        reset();
        setEditId(null);
        setTampilForm(true);
    }

    function editUser(user: User) {
        setEditId(user.id);
        setData({
            name: user.name,
            email: user.email,
            password: '',
            role: user.role,
        });
        setTampilForm(true);
    }

    function simpanUser(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editId !== null) {
            put(`/usermanagements/${editId}`, {
                onSuccess: () => {
                    setTampilForm(false);
                    setEditId(null);
                    reset();
                },
            });
        } else {
            post('/usermanagements', {
                onSuccess: () => {
                    setTampilForm(false);
                    reset();
                },
            });
        }
    }

    function hapusUser(id: number) {
        if (!window.confirm('Yakin ingin menghapus akun ini?')) {
            return;
        }

        router.delete(`/usermanagements/${id}`);
    }

    return (
        <>
            <Head title="Manajemen Pengguna" />

            <div className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                Manajemen Pengguna
                            </h1>
                            <p className="mt-1 text-gray-600">
                                Kelola akun anggota dan admin SiPustaka.
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <a
                                href="/dashboard"
                                className="rounded-lg bg-gray-700 px-4 py-2 text-white"
                            >
                                Dashboard
                            </a>

                            <button
                                onClick={tambahUser}
                                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                            >
                                + Tambah Pengguna
                            </button>
                        </div>
                    </div>

                    {tampilForm && (
                        <div className="mb-6 rounded-xl bg-white p-6 shadow">
                            <h2 className="mb-4 text-lg font-semibold">
                                {editId !== null
                                    ? 'Edit Pengguna'
                                    : 'Tambah Pengguna'}
                            </h2>

                            <form onSubmit={simpanUser} className="space-y-4">
                                <div>
                                    <label className="mb-1 block font-medium">
                                        Nama
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        className="w-full rounded-lg border p-2"
                                        required
                                    />
                                    {errors.name && (
                                        <p className="text-sm text-red-600">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block font-medium">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full rounded-lg border p-2"
                                        required
                                    />
                                    {errors.email && (
                                        <p className="text-sm text-red-600">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block font-medium">
                                        Password {editId !== null && '(Kosongkan jika tidak diubah)'}
                                    </label>
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        className="w-full rounded-lg border p-2"
                                        required={editId === null}
                                    />
                                    {errors.password && (
                                        <p className="text-sm text-red-600">
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block font-medium">
                                        Role
                                    </label>
                                    <select
                                        value={data.role}
                                        onChange={(e) =>
                                            setData(
                                                'role',
                                                e.target.value as 'admin' | 'user',
                                            )
                                        }
                                        className="w-full rounded-lg border p-2"
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    {errors.role && (
                                        <p className="text-sm text-red-600">
                                            {errors.role}
                                        </p>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan'}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTampilForm(false);
                                            reset();
                                        }}
                                        className="rounded-lg bg-gray-500 px-5 py-2 text-white"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="overflow-hidden rounded-xl bg-white shadow">
                        <div className="border-b p-5">
                            <h2 className="text-lg font-semibold">
                                Daftar Pengguna
                            </h2>
                            <p className="text-sm text-gray-500">
                                Total {users.length} akun
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-600">
                                    <tr>
                                        <th className="px-5 py-3">No</th>
                                        <th className="px-5 py-3">Nama</th>
                                        <th className="px-5 py-3">Email</th>
                                        <th className="px-5 py-3">Role</th>
                                        <th className="px-5 py-3">Aksi</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.length > 0 ? (
                                        users.map((user, index) => (
                                            <tr
                                                key={user.id}
                                                className="border-t hover:bg-gray-50"
                                            >
                                                <td className="px-5 py-4">
                                                    {index + 1}
                                                </td>
                                                <td className="px-5 py-4">
                                                    {user.name}
                                                </td>
                                                <td className="px-5 py-4">
                                                    {user.email}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className={`rounded-full px-3 py-1 text-xs ${
                                                        user.role === 'admin'
                                                            ? 'bg-purple-100 text-purple-700'
                                                            : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => editUser(user)}
                                                            className="rounded bg-yellow-500 px-3 py-1 text-white"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() => hapusUser(user.id)}
                                                            className="rounded bg-red-600 px-3 py-1 text-white"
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
                                                colSpan={5}
                                                className="px-5 py-10 text-center text-gray-500"
                                            >
                                                Belum ada pengguna.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
