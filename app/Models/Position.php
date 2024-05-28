<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Position extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'priority_id'];

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function priority()
    {
        return $this->belongsTo(Priority::class);
    }
}
