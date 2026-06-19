import TaskItem from "./TaskItem"

function TaskList({ tasks, onDeleteTask, onEditTask }) {
  if (tasks.length === 0) {
    return (
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center text-gray-500">
        Henüz görev eklenmedi.
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Görev Listesi
      </h2>

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskList