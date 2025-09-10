<?php

namespace App\Http\Controllers;

use App\Models\JournalEntries;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $JournalEntries = JournalEntries::all();
        return Inertia::render('dashboard', [
            'journalEntries' => $JournalEntries
        ]);
    }
}
