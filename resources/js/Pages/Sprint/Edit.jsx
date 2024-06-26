import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import TextAreaInput from "@/Components/TextAreaInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import SelectInput from "@/Components/SelectInput";

export default function Edit({auth, sprint, projects}) {
    const {data, setData, post, errors, reset} = useForm({
        name: sprint.name || "",
        status: sprint.status || "",
        description: sprint.description || "",
        due_date: sprint.due_date || "",
        project_id: sprint.project_id || "",
        _method: 'PUT'
    })

    const onSubmit = (e) => {
        e.preventDefault();

        post(route('sprint.update', sprint.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
                        Изменение спринта "{sprint.name}"                    </h2>
                </div>
            }
        >
            <Head title="Спринты" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        {/* <div className="p-6 text-gray-900 dark:text-gray-100"> */}
                            <form onSubmit={onSubmit} className="p-4 sm:p-8 bg-white dark:bg-gray-800 shadow sm:rounded-lg"> 
                                <div>
                                    <InputLabel htmlFor="sprint_project_id" value="Проект" />

                                    <SelectInput
                                    name="project_id"
                                    id="sprint_project_id"
                                    value={data.project_id}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("project_id", e.target.value)}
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
                                    <InputLabel htmlFor="sprint_name" value="Название спринта" />

                                    <TextInput
                                        id="sprint_name"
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
                                        htmlFor="sprint_description"
                                        value="Описание спринта"
                                    />

                                    <TextAreaInput
                                        id="sprint_description"
                                        name="description"
                                        value={data.description}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData("description", e.target.value)}
                                    />

                                    <InputError message={errors.description} className="mt-2" />
                                </div>
                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="sprint_due_date"
                                        value="Срок спринта"
                                    />

                                    <TextInput
                                        id="sprint_due_date"
                                        type="date"
                                        name="due_date"
                                        value={data.due_date}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData("due_date", e.target.value)}
                                    />

                                    <InputError message={errors.due_date} className="mt-2" />
                                </div>
                                <div className="mt-4">
                                    <InputLabel htmlFor="sprint_status" value="Статус спринта" />

                                    <SelectInput
                                        name="status"
                                        id="sprint_status"
                                        value={data.status}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData("status", e.target.value)}
                                    >
                                        <option value="">Выберите статус</option>
                                        <option value="to_do">Создан</option>
                                        <option value="in_progress">В работе</option>
                                        <option value="pending">На рассмотрении</option>
                                        <option value="completed">Завершен</option>
                                    </SelectInput>

                                    <InputError message={errors.sprint_status} className="mt-2" />
                                </div>
                                <div className="mt-4 text-right">
                                    <Link
                                        href={route("sprint.index")}
                                        className="bg-gray-100 py-1 px-3 text-gray-800 rounded shadow transition-all hover:bg-gray-200 mr-2"
                                    >
                                        Отменить
                                    </Link>
                                    <button className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600">
                                        Подтвердить
                                    </button>
                                </div>   
                            </form>                        
                        {/* </div> */}
                    </div>
                </div>
            </div>

        </AuthenticatedLayout>
    )
}