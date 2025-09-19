import { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  return (
    
    <div style={{width:"100%",
      textAlign:"center"
    }}>


<h2>Todo App</h2>

      <input
        type={"text"}
        value={task}
        placeholder="Enter Your Task"
        style={{borderRadius:"20px", width:"250",height:"35px",borderColor:"green"}}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask} className={"btn btn-success"} style={{width:"60px",marginLeft:"5px"}}>Add</button>
     <div> <ul >
        {tasks.map((value, index) => (
          <li style={{ listStyle: "none",
            color:"green",
            width:"100%",
            marginTop:"10px"
           }} key={index}>
            {value}

            <button style={{marginLeft:"10px",
              borderRadius:"8px",
              backgroundColor:"red",
              color:"white",
              border:"none"
            }}
              onClick={() => {
                deleteTask(index);
              }}
            >
              delete {index + 1}
            </button>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}

export default TodoApp;
