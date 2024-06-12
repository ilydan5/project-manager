import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { PROJECT_STATUS_TEXT_MAP, PROJECT_STATUS_CLASS_MAP } from "@/constants";
import { Head, useForm, usePage, router, Link } from "@inertiajs/react";
import TasksTable from "../Task/TasksTable";
import KanbanBoard from "@/Components/KanbanBoard";
import SprintSelector from "@/Components/SprintSelector";
import SelectInput from "@/Components/SelectInput";
import InputLabel from "@/Components/InputLabel";


export default function Show({ auth, project, tasks, sprints, queryParams }) {

    const { data, setData, post, errors, reset } = useForm({
        sprint_id: "",
      });
    
      queryParams = queryParams || {};
      const getBySprint = (name, value) => {
        setData(name, value);  // Update the form state with the selected priority
    
        if (value) {
          queryParams[name] = value;
        } else {
          delete queryParams[name];
        }
    
        router.get(route("project.show", project.id), queryParams, {
          replace: true,
          preserveState: true,
          preserveScroll: true,
          onSuccess: page => {
            setData('sprint_id', value);  // Maintain the priority_id in the form state
          }
        });
      };

  return (
    <AuthenticatedLayout
      user={auth.user}
      header={
        <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
          {`Project "${project.name}"`}
        </h2>
      }
    >
      <Head title={`Project "${project.name}"`} />
      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900 dark:text-gray-100">
              <div className="grid gap-1 grid-cols-2 mt-2">
                <div>
                  <div>
                    <label className="font-bold text-lg">ID проекта</label>
                    <p className="mt-1">{project.id}</p>
                  </div>
                  <div>
                    <label className="font-bold text-lg">Название проекта</label>
                    <p className="mt-1">{project.name}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Статус проекта</label>
                    <p className="mt-1">
                      <span
                        className={
                          "px-2 py-1 rounded text-white " +
                          PROJECT_STATUS_CLASS_MAP[project.status]
                        }
                      >
                        {PROJECT_STATUS_TEXT_MAP[project.status]}
                      </span>
                    </p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Создатель</label>
                    <p className="mt-1">{project.createdBy.name}</p>
                  </div>
                </div>
                <div>
                  <div>
                    <label className="font-bold text-lg">Срок проекта</label>
                    <p className="mt-1">{project.due_date}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Создан</label>
                    <p className="mt-1">{project.created_at}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Обновлен</label>
                    <p className="mt-1">{project.updatedBy.name}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="font-bold text-lg">Описание проекта</label>
                  <p className="mt-1">{project.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pb-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900 dark:text-gray-100">
                <form
                className="p-4 sm:p-8 bg-white dark:bg-gray-800 shadow sm:rounded-lg"
                >
                    <InputLabel htmlFor="project_sprint_id" value="Спринт" />

                    <SelectInput
                        name="sprint_id"
                        id="project_sprint_id"
                        className="mt-1 block w-full"
                        value={data.sprint_id}
                        onChange={(e) => getBySprint("sprint_id", e.target.value)}
                    >
                        <option value="">Выберите спринт</option>
                        {sprints.data.map((sprint) => (
                        <option value={sprint.id} key={sprint.id}>
                            {sprint.name}
                        </option>
                        ))}
                    </SelectInput>
                </form>
                {data.sprint_id && <KanbanBoard tasks={tasks} />}
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}