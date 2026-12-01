<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        // ADMIN -> Admin Dashboard
        if ($user->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }

        // USER -> User Dashboard
        if ($user->role === 'user') {
            return Inertia::render('User/Dashboard');
        }

        // PURANA CODE - Wesa ka wesa
        return Inertia::render('Dashboard');
    }
} 