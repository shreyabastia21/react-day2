import Dashboard from "./components/Dashboard";
import Counter from "./components/Counter";
import SearchBar from "./components/SearchBar";
import SecretMessage from "./components/SecretMessage";
import TodoList from "./components/TodoList";
import FocusInput from "./components/FocusInput";

function App() {
  return (
    <div className="app">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>🚀 Day 2</h2>

        <p className="active">🏠 Dashboard</p>
        <p>📊 Counter</p>
        <p>🔍 Search</p>
        <p>📝 Todo</p>
      </div>

      {/* Main */}
      <div className="main">

        {/* Header */}
        <div className="header">
          <h2>React Dashboard</h2>
          <p
  style={{
    fontSize: "100px",
    fontWeight: "700",
    color: "#1e293b"
  }}
>
  Welcome Back 
</p>
        </div>

        <div className="content">

  <div className="card">
    <h3>👤 User Dashboard</h3>
    <Dashboard />
  </div>

  <div className="card">
    <h3>📊 Counter</h3>
    <Counter />
  </div>

  <div className="card">
    <h3>🔍 Search</h3>
    <Search />
  </div>

  <div className="card">
    <h3>📝 Todo List</h3>
    <TodoList />
  </div>

  
  <div className="card">
    <h3>🎯 Focus Input</h3>
    <FocusInput />
  </div>

  <div className="card">
    <h3>🔐 Secret Message</h3>
    <SecretMessage />
  </div>

</div>

      </div>
    </div>
  );
}

export default App;