import TodoApp from "./components/TodoApp";
import FormWithPassword from "./components/FormWithPassword";
import ProgressBar from "./components/ProgressBar";
import CountdownTimer from "./components/CountdownTimer";
import SearchList from "./components/SearchList";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>React Assignment</h1>
      <TodoApp />
      <FormWithPassword />
      <ProgressBar />
      <CountdownTimer />
      <SearchList />
    </div>
  );
}
