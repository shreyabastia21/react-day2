export default function TodoList() {
  const tasks = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build App" },
    { id: 3, task: "Practice" },
    { id: 4, task: "Interview Prep" },
  ];

  return (
    <div className="card">
      <h3>📝 Todo List</h3>

      <ul>
        {tasks.map((t) => (
  <li
  key={t.id}
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px" 
  }}
>
  <span>{t.task}</span>
  <button>Delete</button>
</li>
        ))}
      </ul>
    </div>
  );
}