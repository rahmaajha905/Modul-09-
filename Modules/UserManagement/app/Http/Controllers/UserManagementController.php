<?php

namespace Modules\UserManagement\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserManagementController extends Controller
{
    private function cekAdmin(): void
    {
        abort_unless(Auth::user()?->role === 'admin', 403);
    }

    public function index()
    {
        $this->cekAdmin();

        return Inertia::render('UserManagement::Index', [
            'users' => User::select(
                'id',
                'name',
                'email',
                'role',
                'created_at'
            )->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $this->cekAdmin();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'role' => ['required', Rule::in(['admin', 'user'])],
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        return back()->with('success', 'Akun berhasil ditambahkan.');
    }

    public function update(Request $request, int $id)
    {
        $this->cekAdmin();

        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'role' => ['required', Rule::in(['admin', 'user'])],
            'password' => ['nullable', 'string', 'min:8'],
        ]);

        if ($user->id === Auth::id() && $validated['role'] !== 'admin') {
            abort(403, 'Admin tidak dapat menurunkan role akunnya sendiri.');
        }

        $user->name = $validated['name'];
        $user->email = $validated['email'];
        $user->role = $validated['role'];

        if (!empty($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }

        $user->save();

        return back()->with('success', 'Akun berhasil diperbarui.');
    }

    public function destroy(int $id)
    {
        $this->cekAdmin();

        $user = User::findOrFail($id);

        if ($user->id === Auth::id()) {
            abort(403, 'Admin tidak dapat menghapus akunnya sendiri.');
        }

        $user->delete();

        return back()->with('success', 'Akun berhasil dihapus.');
    }
}
