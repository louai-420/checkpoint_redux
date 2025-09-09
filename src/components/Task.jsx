import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/taskSlice";
import { useState } from "react";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    if (editMode && newDesc.trim() !== "") {
      dispatch(editTask({ id: task.id, newDesc }));
    }
    setEditMode(!editMode);
  };

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      {editMode ? (
        <input
          type="text"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      ) : (
        <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
          {task.description}
        </span>
      )}
      <button onClick={handleEdit}>
        {editMode ? "Sauvegarder" : "Modifier"}
      </button>
    </div>
  );
};

export default Task;
