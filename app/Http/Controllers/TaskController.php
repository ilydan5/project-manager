<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProjectResource;
use App\Http\Resources\TaskResource;
use App\Http\Resources\UserResource;
use App\Http\Resources\SprintResource;
use App\Http\Resources\PriorityResource;
use App\Http\Resources\PositionResource;
use App\Models\Project;
use App\Models\Task;
use App\Models\Sprint;
use App\Models\Priority;
use App\Models\Position;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query = Task::query();

        $sortField = request("sort_field", 'created_at');
        $sortDirection = request("sort_direction", "desc");

        if (request("name")) {
            $query->where("name", "like", "%" . request("name") . "%");
        }
        if (request("status")) {
            $query->where("status", request("status"));
        }

        $tasks = $query->orderBy($sortField, $sortDirection)
            ->paginate(10)
            ->onEachSide(1);

        return inertia("Task/Index", [
            "tasks" => TaskResource::collection($tasks),
            'queryParams' => request()->query() ?: null,
            'success' => session('success'),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $projects = Project::query()->orderBy('name', 'asc')->get();
        $priorities = Priority::query()->orderBy('name', 'asc')->get();
        $priorityId = request()->query('priority_id');
        $projectId = request()->query('project_id');
        $positionId = Position::query()->where('priority_id', $priorityId)->get();

        if (request("priority_id")) {
            // Assuming you have a relationship defined in the User model to filter by priority
            $users = User::query()->where('position_id', $priorityId)->orderBy('name', 'asc')->get();
        } else {
            $users = User::query()->orderBy('name', 'asc')->get();
        }

        if (request("project_id")) {
            // Assuming you have a relationship defined in the User model to filter by priority
            $sprints = Sprint::query()->where('project_id', $projectId)->orderBy('name', 'asc')->get();
        } else {
            $sprints = Sprint::query()->orderBy('name', 'asc')->get();
        }

        return inertia("Task/Create", [
            'projects' => ProjectResource::collection($projects),
            'users' => UserResource::collection($users),
            'sprints' => SprintResource::collection($sprints),
            'priorities' => PriorityResource::collection($priorities),
            'queryParams' => request()->query() ?: null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskRequest $request)
    {
        $data = $request->validated();
        
        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();
        
        Task::create($data);

        return to_route('task.index')
            ->with('success', 'Задача была создана');
    }

    /**
     * Display the specified resource.
     */
    public function show(Task $task)
    {
        $task->load('comments.user');

        return inertia('Task/Show', [
            'task' => new TaskResource($task),
            'comments' => $task->comments,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Task $task)
    {
        $projects = Project::query()->orderBy('name', 'asc')->get();
        $priorities = Priority::query()->orderBy('name', 'asc')->get();
        $priorityId = request()->query('priority_id');
        $projectId = request()->query('project_id');
        $positionId = Position::query()->where('priority_id', $priorityId)->get();

        if (request("priority_id")) {
            // Assuming you have a relationship defined in the User model to filter by priority
            $users = User::query()->where('position_id', $priorityId)->orderBy('name', 'asc')->get();
        } else {
            $users = User::query()->orderBy('name', 'asc')->get();
        }

        if (request("project_id")) {
            // Assuming you have a relationship defined in the User model to filter by priority
            $sprints = Sprint::query()->where('project_id', $projectId)->orderBy('name', 'asc')->get();
        } else {
            $sprints = Sprint::query()->orderBy('name', 'asc')->get();
        }

        return inertia("Task/Edit", [
            'task' => new TaskResource($task),
            'projects' => ProjectResource::collection($projects),
            'users' => UserResource::collection($users),
            'sprints' => SprintResource::collection($sprints),
            'priorities' => PriorityResource::collection($priorities),
            'queryParams' => request()->query() ?: null,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, Task $task)
    {
        $data = $request->validated();
        
        $data['updated_by'] = Auth::id();
        
        $task->update($data);

        return to_route('task.index')
            ->with('success', "Задача \"$task->name\" была обновлена");
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task)
    {
        $name = $task->name;
        $task->delete();
        
        return to_route('task.index')
            ->with('success', "Задача \"$name\" была удалена");
    }

    public function myTasks()
    {
        $user = auth()->user();
        $query = Task::query()->where('assigned_user_id', $user->id);

        $sortField = request("sort_field", 'created_at');
        $sortDirection = request("sort_direction", "desc");

        if (request("name")) {
            $query->where("name", "like", "%" . request("name") . "%");
        }
        if (request("status")) {
            $query->where("status", request("status"));
        }

        $tasks = $query->orderBy($sortField, $sortDirection)
            ->paginate(10)
            ->onEachSide(1);

        return inertia("Task/Index", [
            "tasks" => TaskResource::collection($tasks),
            'queryParams' => request()->query() ?: null,
            'success' => session('success'),
        ]);
    }

    public function updateStatus(Task $task)
    {

        // Обновление статуса задачи
        $task->status = request('status');
        $task->save();

        return redirect()->route('task.show', $task->id)->with('success', 'Статус задачи изменен');
    }
}