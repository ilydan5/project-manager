<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTaskRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "name" => ['required', 'max:255'],
            "description" => ['nullable', 'string'],
            'due_date' => ['nullable', 'date'],
            // 'project_id' => ['required', 'exists:projects,id'],
            'sprint_id' => ['required', 'exists:sprints,id'],
            'assigned_user_id' => ['required', 'exists:users,id'],
            'status' => [
                'required',
                Rule::in(['to_do', 'pending', 'in_progress', 'rejected', 'completed'])
            ],
            'priority_id' => ['required', 'exists:priorities,id']
        ];
    }
}