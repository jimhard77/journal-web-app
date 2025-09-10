<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JournalEntries extends Model
{
    // protected $table = "journal_entries";
    protected $fillable = ["id", "user_id", "tags_id", "moods_id", "title", "content", "is_privated", "pinned", "created_at", "updated_at", "archive"];
}
