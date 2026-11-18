<?php

namespace Modules\Peminjaman\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Modules\Buku\Models\Buku;
use Modules\Peminjaman\Models\Peminjaman;
use Modules\Peminjaman\Http\Requests\StorePeminjamanRequest;
use Modules\Peminjaman\Http\Requests\UpdatePeminjamanRequest;

class PeminjamanController extends Controller
{
    public function index()
    {
        /** @var User|null $user */
        $user = Auth::user();

        $query = Peminjaman::with(['user', 'buku'])->latest();

        if ($user->role !== 'admin') {
            $query->where('user_id', $user->id);
        }

        return Inertia::render('Peminjaman::Index', [
            'peminjamans' => $query->get(),

            'bukus' => Buku::select(
                'id',
                'judul',
                'penulis',
                'stok'
            )->get(),

            'users' => $user->role === 'admin'
                ? User::select('id', 'name')->get()
                : [],
        ]);
    }

    public function create()
    {
        return response()->json([
            'message' => 'Form peminjaman',
        ]);
    }

    public function store(StorePeminjamanRequest $request)
    {
        /** @var User|null $user */
        $user = Auth::user();

        $validated = $request->validated();

        if ($user->role !== 'admin') {
            $validated['user_id'] = $user->id;
        }

        if ($request->hasFile('file_bukti')) {
            $validated['file_bukti'] = $request
                ->file('file_bukti')
                ->store('bukti-peminjaman', 'public');
        }

        $peminjaman = Peminjaman::create($validated);

        return response()->json([
            'message' => 'Peminjaman berhasil ditambahkan.',
            'data' => $peminjaman,
        ], 201);
    }

    public function show(int $id)
    {
        /** @var User|null $user */
        $user = Auth::user();

        $peminjaman = Peminjaman::with(['user', 'buku'])
            ->findOrFail($id);

        if (
            $user->role !== 'admin' &&
            $peminjaman->user_id !== $user->id
        ) {
            abort(403);
        }

        return response()->json($peminjaman);
    }

    public function edit(int $id)
    {
        return $this->show($id);
    }

    public function update(
        UpdatePeminjamanRequest $request,
        int $id
    ) {
        /** @var User|null $user */
        $user = Auth::user();

        $peminjaman = Peminjaman::findOrFail($id);

        if (
            $user->role !== 'admin' &&
            $peminjaman->user_id !== $user->id
        ) {
            abort(403);
        }

        $validated = $request->validated();

        if ($user->role !== 'admin') {
            unset($validated['user_id']);
        }

        if ($request->hasFile('file_bukti')) {
            if ($peminjaman->file_bukti) {
                Storage::disk('public')->delete(
                    $peminjaman->file_bukti
                );
            }

            $validated['file_bukti'] = $request
                ->file('file_bukti')
                ->store('bukti-peminjaman', 'public');
        }

        $peminjaman->update($validated);

        return response()->json([
            'message' => 'Peminjaman berhasil diperbarui.',
            'data' => $peminjaman,
        ]);
    }

    public function destroy(int $id)
    {
        /** @var User|null $user */
        $user = Auth::user();

        $peminjaman = Peminjaman::findOrFail($id);

        if (
            $user->role !== 'admin' &&
            $peminjaman->user_id !== $user->id
        ) {
            abort(403);
        }

        if ($peminjaman->file_bukti) {
            Storage::disk('public')->delete(
                $peminjaman->file_bukti
            );
        }

        $peminjaman->delete();

        return response()->json([
            'message' => 'Peminjaman berhasil dihapus.',
        ]);
    }
}
