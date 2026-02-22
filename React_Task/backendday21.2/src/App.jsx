// import React, { useEffect, useState } from "react";

// const Users = () => {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => {
//         setUsers(data);
//       });
//   }, []); 
//   return (
//     <div className="bg-black text text-white text-2xl h-100 ">
//       <h2>User List :</h2>

//       {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// };

// export default Users;


//------------------------------------------------------------------------------------------------------------------------------------------------------------


// import React, { useState } from "react";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchUsers = () => {
//     setLoading(true);

//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => {
//         setUsers(data);
//         setLoading(false); 
//       });
//   };

//   return (
//     <div className="bg-blue-500 h-100 ">

//       <button className="bg-lime-500 p-1.5 rounded-2xl mt-2 ml-2" onClick={fetchUsers}>Fetch Users</button>

//       <div>
//       {loading && <p>Loading...</p>}
//       </div>

//       <div className="text text-2xl text-white">   
//         {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//       </div>

//     </div>
//   );
// };

// export default Users;


//------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// import React, { useEffect, useState } from "react";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => {
//         setUsers(data);
//       });
//   }, []); 

//   return (
//     <div className="bg-green-500 h-100">
//       <div >     
//         <button className="bg-fuchsia-500 w-25 mt-2 ml-2 p-1 rounded-2xl text text-white" onClick={() => setShow(!show)}>
//         {show ? "Hide Users :" : "Show Users :"}
//       </button>
//       </div>

//       <div className="text text-2xl text-white">
//       {show &&
//         users.map((user) => (
//           <p key={user.id}>{user.name}</p>
//         ))}
//         </div>
//     </div>
//   );
// };

// export default Users;




//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// import React, { useEffect, useState } from "react";

// const Users = () => {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => {
//         setUsers(data);
//       });
//   }, []);

//   return (
//     <div className="bg-black h-100 ">
//       <div >
//         <h3 className="bg-green-600 w-30 rounded ml-2  " >First 5 Users :</h3>
//       </div>

//       <div className="text text-white text-2xl">
//         {users.slice(0, 5).map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//       </div>

//     </div>
//   );
// };

// export default Users;



//------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// import React, { useEffect, useState } from "react";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [isReversed, setIsReversed] = useState(false);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => {
//         setUsers(data);
//       });
//   }, []);

//   const displayedUsers = isReversed
//     ? [...users].reverse()
//     : users;

//   return (
//     <div className="bg-blue-500 h-100">
//       <div>
//       <button className="bg-red-500 ml-2 mt-2 w-30 rounded-2xl  " onClick={() => setIsReversed(!isReversed)}>
//         {isReversed ? "Normal Order" : "Reverse Order"}
//       </button>
//       </div>

//       <div className="text text-white">
//       {displayedUsers.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//       </div>
//     </div>
//   );
// };

// export default Users;





import { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle Child
      </button>

      {show && <Child />}
    </div>
  );
};

export default Parent;
