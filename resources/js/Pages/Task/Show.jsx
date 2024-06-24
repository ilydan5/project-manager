import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm, router } from "@inertiajs/react";
import {
  TASK_PRIORITY_CLASS_MAP,
  TASK_PRIORITY_TEXT_MAP,
  TASK_STATUS_CLASS_MAP,
  TASK_STATUS_TEXT_MAP,
} from "@/constants.jsx";

export default function Show({ auth, task, comments }) {
  const { data, setData, post, errors } = useForm({
    content: "",
  });

  const deleteComment = (commentId) => {
    if (confirm("Вы уверены, что хотите удалить этот комментарий?")) {
      router.delete(route("comment.destroy", commentId), {
        onSuccess: () => {
          alert("Комментарий успешно удален");
        },
        onError: (errors) => {
          alert("Ошибка при удалении комментария");
        },
      });
    }
  };

  const changeStatusToInProgress = () => {
    router.put(route("task.updateStatus", task.id), {
      status: "in_progress",
    }, {
      onSuccess: () => {
        alert("Статус задачи изменен на 'В прогрессе'");
      },
      onError: (errors) => {
        alert("Ошибка при изменении статуса задачи");
      },
    });
  };

  const changeStatusToRejected = () => {
    router.put(route("task.updateStatus", task.id), {
      status: "rejected",
    }, {
      onSuccess: () => {
        alert("Статус задачи изменен на 'Отклонена'");
      },
      onError: (errors) => {
        alert("Ошибка при изменении статуса задачи");
      },
    });
  };

  const changeStatusToCompleted = () => {
    router.put(route("task.updateStatus", task.id), {
      status: "completed",
    }, {
      onSuccess: () => {
        alert("Статус задачи изменен на 'Завершена'");
      },
      onError: (errors) => {
        alert("Ошибка при изменении статуса задачи");
      },
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    post(route("comment.store", task.id), {
      onSuccess: () => setData("content", ""), // Очистка поля после успешного добавления
    });
  };

  return (
    <AuthenticatedLayout
      user={auth.user}
      header={
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {`Задача "${task.name}"`}
          </h2>
          {auth.user.role === ("admin" || "project_manager") && (
            <Link
              href={route("task.edit", task.id)}
              className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600"
            >
              Изменить
            </Link>
          )}
          <div className="space-x-4">
            {task.status === "to_do" && (
            <button
                    onClick={changeStatusToInProgress}
                    className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600"
            >
                    Принять
            </button>
            )}
            {task.status === "to_do" && (
            <button
                    onClick={changeStatusToRejected}
                    className="bg-red-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600"
            >
                    Отклонить
            </button>
            )}
          </div>
          {task.status === "in_progress" && (
          <button
                  onClick={changeStatusToCompleted}
                  className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600"
          >
                  Выполнить
          </button>
          )}
        </div>
      }
    >
      <Head title={`Задача "${task.name}"`} />
      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900 dark:text-gray-100">
              <div className="grid gap-1 grid-cols-2 mt-2">
                <div>
                  <div>
                    <label className="font-bold text-lg">ID задачи</label>
                    <p className="mt-1">{task.id}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Название задачи</label>
                    <p className="mt-1">{task.name}</p>
                  </div>

                  <div className="mt-4">
                    <label className="font-bold text-lg">Статус задачи</label>
                    <p className="mt-1">
                      <span
                        className={
                          "px-2 py-1 rounded text-white " +
                          TASK_STATUS_CLASS_MAP[task.status]
                        }
                      >
                        {TASK_STATUS_TEXT_MAP[task.status]}
                      </span>
                    </p>
                  </div>

                  <div className="mt-4">
                    <label className="font-bold text-lg">Приоритет задачи</label>
                    <p className="mt-1">{task.priority.name}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Создатель</label>
                    <p className="mt-1">{task.createdBy.name}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Исполнитель</label>
                    <p className="mt-1">{task.assignedUser.name}</p>
                  </div>
                </div>
                <div>
                  <div>
                    <label className="font-bold text-lg">Срок задачи</label>
                    <p className="mt-1">{task.due_date}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Создана</label>
                    <p className="mt-1">{task.created_at}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Обновлена</label>
                    <p className="mt-1">{task.updatedBy.name}</p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Проект</label>
                    <p className="mt-1">
                      <Link
                        href={route("project.show", task.sprint.project.id)}
                        className="hover:underline"
                      >
                        {task.sprint.project.name}
                      </Link>
                    </p>
                  </div>
                  <div className="mt-4">
                    <label className="font-bold text-lg">Спринт</label>
                    <p className="mt-1">{task.sprint.name}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="font-bold text-lg">Описание задачи</label>
                <p className="mt-1">{task.description}</p>
              </div>

              <div className="mt-4">
                
              </div>

              {/* Комментарии */}
              <div className="mt-8">
                <h3 className="font-bold text-lg">Комментарии</h3>
                {comments.length > 0 ? (
                  comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="mt-4 p-4 border rounded-lg bg-gray-100"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-blue-800">
                            {comment.user.name}
                          </p>
                          <p className="mt-2 text-gray-900">{comment.content}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(comment.created_at).toLocaleString()}
                          </p>
                        </div>
                        {auth.user.id === comment.user_id && (
                          <button
                            onClick={() => deleteComment(comment.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            Удалить
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="mt-4 text-gray-700">Нет комментариев</p>
                )}

                <form onSubmit={onSubmit} className="mt-4">
                  <textarea
                    className="w-full rounded-lg border-gray-300 dark:bg-gray-800"
                    value={data.content}
                    onChange={(e) => setData("content", e.target.value)}
                    placeholder="Написать комментарий..."
                  />
                  {errors.content && (
                    <p className="text-red-500 mt-1">{errors.content}</p>
                  )}
                  <button
                    type="submit"
                    className="mt-2 bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600"
                  >
                    Отправить
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}