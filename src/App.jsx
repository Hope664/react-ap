import { useState } from "react";

function Users(props){
  return(
    <li>
      {props.name} {props.age} {props.isOnline ? "online" : "offline"}
    </li>
  );
}
function App(){
  const [users,setUsers] = useState([
 {name: "umuhoza", age:18, isOnline: true},
  {name: "Hope", age:20, isOnline: false},
  {name: "stin", age:22, isOnline: true}
  ]);
  function toggleStatus(index) {
const updatedUsers = users.map((user, i)=>{
  if(i === index){
  return{...user,isOnline: !user.isOnline}
  }
  return user;
});
setUsers(updatedUsers);
  }
  return(
    <ul>
      {users.map((user,index)=>(
        <div key={index}>
<Users
name={user.name}
age={user.age}
isOnline= {user.isOnline}
/>
<button onClick={()=> toggleStatus(index)}>
  choose 
</button>
</div>
      ))}
      </ul>
  );
}
export default App;
        