
import TodoItem from "./TodoItem"

function TodoList(props){
    const activityArr = props.activityArr
    const setActivityArr = props.setActivityArr
    
    return(
        <div className="bg-[#BDB4EA] border rounded p-2 flex-grow">
            <h1 className="text-2xl font-medium">Today's Activity</h1>
            {/* <p>You haven't added any Activity yet</p> */}
            {/* <p>{activityArr[0].activity}</p> */}
            {activityArr.length == 0?<p>You haven't added any Activity yet</p>:""}
            {
                activityArr.map(function(item,index){
                    return <TodoItem id={item.id} item={item} index={index} activityArr={activityArr} setActivityArr={setActivityArr}></TodoItem>
                })
            }
          </div>
    )
}

export default TodoList