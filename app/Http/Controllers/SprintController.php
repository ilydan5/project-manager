<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\StoreSprintRequest;
use App\Http\Requests\UpdateSprintRequest;
use App\Http\Resources\ProjectResource;
use App\Http\Resources\SprintResource;
use App\Models\Project;
use App\Models\Sprint;
use Illuminate\Support\Facades\Auth;

class SprintController extends Controller
{
    public function index()
    {
        $query = Sprint::query();

        $sortField = request("sort_field", 'created_at');
        $sortDirection = request("sort_direction", "desc");

        if (request("name")) {
            $query->where("name", "like", "%" . request("name") . "%");
        }
        if (request("status")) {
            $query->where("status", request("status"));
        }

        $sprints = $query->orderBy($sortField, $sortDirection)
            ->paginate(10)
            ->onEachSide(1);

        return inertia("Sprint/Index", [
            "sprints" => SprintResource::collection($sprints),
            'queryParams' => request()->query() ?: null,
            'success' => session('success'),
        ]);
    }

    public function create()
    {
        $projects = Project::query()->orderBy('name', 'asc')->get();
        return inertia('Sprint/Create', ['projects' => ProjectResource::collection($projects),]);
    }

    public function store(StoreSprintRequest $request)
    {
        $data = $request->validated();
        
        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();
        
        Sprint::create($data);
        
        return to_route('sprint.index')->with('success', 'Спринт был создан');
    }

    public function edit(Sprint $sprint)
    {
        $projects = Project::query()->orderBy('name', 'asc')->get();

        return inertia("Sprint/Edit", [
            'sprint' => new SprintResource($sprint),
            'projects' => ProjectResource::collection($projects),
        ]);
    }

    public function update(UpdateSprintRequest $request, Sprint $sprint)
    {
        $data = $request->validated();
        
        $data['updated_by'] = Auth::id();
        
        $sprint->update($data);

        return to_route('sprint.index')
            ->with('success', "Спринт \"$sprint->name\" был обновлен");
    }

    public function destroy(Sprint $sprint)
    {
        $name = $sprint->name;
        $sprint->tasks()->delete();
        $sprint->delete();
        
        return to_route('sprint.index')
            ->with('success', "Спринт \"$name\" был удалён");
    }

}
