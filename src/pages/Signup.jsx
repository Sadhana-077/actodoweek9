
import {Link} from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Signup(props){
    const navigate = useNavigate() // usenavigate returna a function and that function is stored in navigate
    const users = props.users
    const setusers = props.setusers
    const [enteredusername,setenteredusername] = useState("")
    const [enteredpassword,setenteredpassword] = useState("")
    function handleusername(e){
        setenteredusername(e.target.value)
    }
    function handlepassword(e){
        setenteredpassword(e.target.value)
    }
    function Adduser(){
        setusers([...users,{username:enteredusername,password:enteredpassword}])
        navigate("/") // navigate function is used to redirect to login page
    }
    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                <p>Signup Here :)</p>
                <div className="flex flex-col gap-2 my-2">
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="username" value={enteredusername} onChange={handleusername}></input>
                     <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="password" value={enteredpassword} onChange={handlepassword}></input>
                 <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="confirm password"></input>
                 <button className="bg-[#FCA201] w-24 p-1 rounded-md" onClick={Adduser}>Signup</button>
                 <p>Already have an account? <Link to={"/"}>Login</Link> </p>
                
                </div>
                
            </div>

        </div>
    )
}

export default Signup