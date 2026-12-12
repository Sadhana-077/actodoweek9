
import { useState } from "react"
import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"

function TodoContainer(){
    const [activityArr,setActivityArr] = useState([
            {
                id:1,
                activity:"Go"
            },
            {
                id:2,
                activity:"Go"
            },
            {
                id:3,
                activity:"Go"
            }
        ])
    return(
        <div>
            <div className="flex gap-5 flex-wrap">
                <AddTodoForm activityArr={activityArr} setActivityArr={setActivityArr}></AddTodoForm>
                <TodoList activityArr={activityArr} setActivityArr={setActivityArr}></TodoList>  
            </div>
        </div>
          
    )
}

export default TodoContainer