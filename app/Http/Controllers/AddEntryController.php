<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class AddEntryController extends Controller
{
    public function index()
    {
        // $JournalEntries = JournalEntries::all();
        return Inertia::render('entry/addEntries', []);
    }
}
