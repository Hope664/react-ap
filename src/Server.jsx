import { useState } from "react";
 
function AddUsers(){
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");


function addUser(){
    setUsers([...users, name]);
    setName("");
}
return (
    <div>
        <input
value={name}
onChange={(e) => setName(e.target.value)}
/>

<button onClick={addUser}>Add</button>
{users.map((user,index) =>(
    <p key={index}>{user}</p>
))}
<h1>Hello hope</h1>
    </div>

);
}
export default AddUsers;