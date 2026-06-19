import { useEffect, useState } from "react"
import { emptyTask } from "../Interfaces/taskModel"

function TaskForm({ onAddTask, onUpdateTask, editingTask, onCancelEdit }) {
  const [task, setTask] = useState(emptyTask)

  useEffect(() => {
    if (editingTask) {
      setTask(editingTask)
    } else {
      setTask(emptyTask)
    }
  }, [editingTask])

  const handleChange = (e) => {
    const { name, value } = e.target

    setTask({
      ...task,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (task.title.trim() === "") {
      alert("Görev başlığı boş bırakılamaz.")
      return
    }

    if (editingTask) {
      onUpdateTask(task)
    } else {
      const newTask = {
        ...task,
        id: Date.now(),
      }

      onAddTask(newTask)
    }

    setTask(emptyTask)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-8"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {editingTask ? "Görevi Güncelle" : "Yeni Görev Ekle"}
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Görev Başlığı
        </label>
        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          placeholder="Örn: JavaScript projesini tamamla"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Görev Açıklaması
        </label>
        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          placeholder="Görev hakkında kısa açıklama yaz"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          rows="3"
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Durum
        </label>
        <select
          name="status"
          value={task.status}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>Bekliyor</option>
          <option>Devam Ediyor</option>
          <option>Tamamlandı</option>
        </select>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className={`w-full text-white font-semibold py-2 rounded-lg transition ${
            editingTask
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {editingTask ? "Görevi Güncelle" : "Görev Ekle"}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="w-full bg-gray-500 text-white font-semibold py-2 rounded-lg hover:bg-gray-600 transition"
          >
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm