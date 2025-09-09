import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/taskSlice";

const ListTask = () => {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = list.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("all"))}>Toutes</button>
        <button onClick={() => dispatch(setFilter("done"))}>Faites</button>
        <button onClick={() => dispatch(setFilter("notDone"))}>
          Non faites
        </button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
