import {Link} from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Login(props){
    const navigate = useNavigate() // usenavigate returna a function and that function is stored in navigate
    const users = props.users
    const setusers = props.setusers
    const [enteredusername,setenteredusername] = useState("")
    const [enteredpassword,setenteredpassword] = useState("")
    const [ruser,setRuser] = useState(true)
    
    function handleusername(e){
        setenteredusername(e.target.value)
    }
    function handlepassword(e){
        setenteredpassword(e.target.value)
    }

    function checkuser(){
        var userfound = false
        users.forEach(function(item){
            if(item.username == enteredusername && item.password == enteredpassword){
                console.log("login success")
                userfound = true
                navigate("/landing",{state:{username:enteredusername}}) // navigate function is used to redirect to landing page and state is used to pass data to landing page
            }
        })
        if(userfound==false){
            console.log("Login failed")
            setRuser(false)
        }
        //else{
        //     console.log("login failed")
        //     setRuser(false)
        // }
        
    }
    
    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                {ruser? <p>I help you manage your activities after you login :)</p>:<p className="text-red-500">Please Signup to continue</p>}
                
                <div className="flex flex-col gap-2 my-2">
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="username" value={enteredusername} onChange={handleusername}></input>
                     <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="password" value={enteredpassword} onChange={handlepassword}></input>
                 
                 <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick={checkuser}>Login</button>
                 <p>Don't have an account? <Link to={"/signup"}>Signup</Link> </p>
                
                </div>
                
            </div>

        </div>
    )
}

export default Login