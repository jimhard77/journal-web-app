<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class MyEntriesContoller extends Controller
{
    public function index()
    {
        // $JournalEntries = JournalEntries::all();
        return Inertia::render('entry/myEntries', []);
    }
}
