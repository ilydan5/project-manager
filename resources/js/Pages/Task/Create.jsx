import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import SelectInput from "@/Components/SelectInput";
import TextAreaInput from "@/Components/TextAreaInput";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm, router } from "@inertiajs/react";

export default function Create({ auth, projects, sprints, users, priorities, queryParams = null }) {
  const { data, setData, post, errors, reset } = useForm({
    name: "",
    status: "to_do",
    description: "",
    priority_id: "",
    due_date: "",
    sprint_id: "",
  });
  

  queryParams = queryParams || {};
  const getByPriority = (name, value) => {
    setData(name, value);  // Update the form state with the selected priority

    if (value) {
      queryParams[name] = value;
    } else {
      delete queryParams[name];
    }

    router.get(route("task.create"), queryParams, {
      replace: true,
      preserveState: true,
      preserveScroll: true,
      onSuccess: page => {
        setData('priority_id', value);  // Maintain the priority_id in the form state
      }
    });
  };

  const getByProject = (name, value) => {
    setData(name, value);  // Update the form state with the selected priority

    if (value) {
      queryParams[name] = value;
    } else {
      delete queryParams[name];
    }

    router.get(route("task.create"), queryParams, {
      replace: true,
      preserveState: true,
      preserveScroll: true,
      onSuccess: page => {
        setData('project_id', value);  // Maintain the priority_id in the form state
      }
    });
  };

  // const [filteredUsers, setFilteredUsers] = useState(users.data);

  // useEffect(() => {
  //   if (data.priority_id) {
  //     axios.get(`/task/create`)
  //       .then(response => {
  //         setFilteredUsers(response.data.data);
  //       })
  //       .catch(error => {
  //         console.error('Error fetching users:', error);
  //       });
  //   } else {
  //     setFilteredUsers(users.data);
  //   }
  // }, [data.priority_id]);

  const onSubmit = (e) => {
    e.preventDefault();

    post(route("task.store"));
  };

  return (
    <AuthenticatedLayout
      user={auth.user}
      header={
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            Создать новую задачу
          </h2>
        </div>
      }
    >
      <Head title="Задачи" />

      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
            <form
              onSubmit={onSubmit}
              className="p-4 sm:p-8 bg-white dark:bg-gray-800 shadow sm:rounded-lg"
            >
              <div className="mt-4">
                <InputLabel htmlFor="task_project_id" value="Проект" />

                <SelectInput
                  name="project_id"
                  id="task_project_id"
                  className="mt-1 block w-full"
                  onChange={(e) => getByProject("project_id", e.target.value)}
                >
                  <option value="">Выберите проект</option>
                  {projects.data.map((project) => (
                    <option value={project.id} key={project.id}>
                      {project.name}
                    </option>
                  ))}
                </SelectInput>

                <InputError message={errors.project_id} className="mt-2" />
              </div>
              <div className="mt-4">
                <InputLabel htmlFor="task_sprint_id" value="Спринт" />

                <SelectInput
                    name="sprint_id"
                    id="task_sprint_id"
                    className="mt-1 block w-full"
                    // value={data.project_id}
                    onChange={(e) => setData("sprint_id", e.target.value)}
                >
                    <option value="">Выберите спринт</option>
                    {sprints.data.map((sprint) => (
                        <option value={sprint.id} key={sprint.id}>
                            {sprint.name}
                        </option>
                    ))}
                </SelectInput>

                <InputError message={errors.sprint_id} className="mt-2" />
              </div>                    
              <div className="mt-4">
                <InputLabel htmlFor="task_name" value="Название задачи" />

                <TextInput
                  id="task_name"
                  type="text"
                  name="name"
                  value={data.name}
                  className="mt-1 block w-full"
                  isFocused={true}
                  onChange={(e) => setData("name", e.target.value)}
                />

                <InputError message={errors.name} className="mt-2" />
              </div>
              <div className="mt-4">
                <InputLabel
                  htmlFor="task_description"
                  value="Описание задачи"
                />

                <TextAreaInput
                  id="task_description"
                  name="description"
                  value={data.description}
                  className="mt-1 block w-full"
                  onChange={(e) => setData("description", e.target.value)}
                />

                <InputError message={errors.description} className="mt-2" />
              </div>
              <div className="mt-4">
                <InputLabel htmlFor="task_due_date" value="Срок задачи" />

                <TextInput
                  id="task_due_date"
                  type="date"
                  name="due_date"
                  value={data.due_date}
                  className="mt-1 block w-full"
                  onChange={(e) => setData("due_date", e.target.value)}
                />

                <InputError message={errors.due_date} className="mt-2" />
              </div>
              <div className="mt-4">
                <InputLabel htmlFor="task_status" value="Статус задачи" />

                <SelectInput
                  name="status"
                  id="task_status"
                  className="mt-1 block w-full"
                  value={data.status}
                  onChange={(e) => setData("status", e.target.value)}
                >
                  <option value="">Выберите статус</option>
                  <option value="to_do">Выдана</option>
                  <option value="in_progress">В работе</option>
                  <option value="pending">На рассмотрении</option>
                  <option value="rejected">Отклонена</option>
                  <option value="completed">Завершена</option>
                </SelectInput>

                <InputError message={errors.task_status} className="mt-2" />
              </div>

              <div className="mt-4">
                <InputLabel htmlFor="task_priority_id" value="Приоритет задачи" />

                <SelectInput
                  name="priority_id"
                  id="task_priority_id"
                  className="mt-1 block w-full"
                  onChange={(e) => getByPriority("priority_id", e.target.value)}
                >
                  <option value="">Выберите приоритет</option>
                  {priorities.data.map((priority) => (
                    <option value={priority.id} key={priority.id}>
                      {priority.name}
                    </option>
                  ))}
                </SelectInput>

                <InputError message={errors.priority_id} className="mt-2" />
              </div>

              <div className="mt-4">
                <InputLabel
                  htmlFor="task_assigned_user"
                  value="Исполнитель"
                />

                <SelectInput
                  name="assigned_user_id"
                  id="task_assigned_user"
                  className="mt-1 block w-full"
                  onChange={(e) => setData("assigned_user_id", e.target.value)}
                >
                  <option value="">Выберите пользователя</option>
                  {users.data.map((user) => (
                    <option value={user.id} key={user.id}>
                      {user.name}
                    </option>
                  ))}
                </SelectInput>

                <InputError
                  message={errors.assigned_user_id}
                  className="mt-2"
                />
              </div>

              <div className="mt-4 text-right">
                <Link
                  href={route("task.index")}
                  className="bg-gray-100 py-1 px-3 text-gray-800 rounded shadow transition-all hover:bg-gray-200 mr-2"
                >
                  Отмена
                </Link>
                <button className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600">
                  Подтвердить
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}