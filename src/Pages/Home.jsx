import { useEffect, useState } from "react"
import TaskForm from "../Components/TaskForm"
import TaskList from "../Components/TaskList"

function Home() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")

    if (savedTasks) {
      return JSON.parse(savedTasks)
    }

    return []
  })

  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = (newTask) => {
    setTasks([...tasks, newTask])
  }

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id)
    setTasks(filteredTasks)
  }

  const editTask = (task) => {
    setEditingTask(task)
  }

  const updateTask = (updatedTask) => {
    const updatedTasks = tasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    )

    setTasks(updatedTasks)
    setEditingTask(null)
  }

  const cancelEdit = () => {
    setEditingTask(null)
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">
            Görev Takip Uygulaması
          </h1>

          <p className="text-center text-gray-600 mb-8">
            ReactJS, Tailwind CSS ve LocalStorage kullanılarak geliştirilen CRUD projesi.
          </p>

          <TaskForm
            onAddTask={addTask}
            onUpdateTask={updateTask}
            editingTask={editingTask}
            onCancelEdit={cancelEdit}
          />

          <TaskList
            tasks={tasks}
            onDeleteTask={deleteTask}
            onEditTask={editTask}
          />
        </div>
      </div>
    </div>
  )
}

export default Home