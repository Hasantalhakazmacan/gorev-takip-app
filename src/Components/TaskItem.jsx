function TaskItem({ task, onDeleteTask, onEditTask }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-gray-800 break-all">
            {task.title}
          </h3>

          <p className="text-gray-600 mt-2 break-all">
            {task.description || "Açıklama girilmedi."}
          </p>

          <span className="inline-block mt-3 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            {task.status}
          </span>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => onEditTask(task)}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
          >
            Düzenle
          </button>

          <button
            onClick={() => onDeleteTask(task.id)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskItem