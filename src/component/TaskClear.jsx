export default function TaskClear({ setInputFormValue }) {
  function clearTasks() {
    setInputFormValue([]);
  }
  return (
    <div className="all-clear">
      <button className="all-clear-btn" onClick={clearTasks}>
        Clear All
      </button>
    </div>
  );
}
