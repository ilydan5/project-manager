<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{
    public function store(Request $request, Task $task)
    {
        $request->validate([
            'content' => 'required|string|max:255',
        ]);

        $comment = new Comment();
        $comment->content = $request->input('content');
        $comment->user_id = Auth::id();
        $comment->task_id = $task->id;
        $comment->save();

        return back();
    }

    public function destroy(Comment $comment)
    {
        // Удалить комментарий
        $comment->delete();
        
        // Вернуть ответ
        return redirect()->back()->with('success', 'Комментарий удален.');
    }
}
