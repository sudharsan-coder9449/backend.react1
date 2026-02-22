// import React, { useState } from 'react'


// const App = () => {

//   const [count,setCount] = useState(0);

//   const handleClick = () => {
//     setCount(prev =>{
//       console.log("prev 1:", prev);
//       return prev + 3;
//     })
//   }

//   return (
//    <>
   
//     <div className='bg-gray-500 p-10 flex items-center justify-center gap-3'>
//       <h1 className='text-2xl  '>Number: {count}</h1>
//       <button className='bg-blue-400 p-2.5 rounded-2xl text-cyan-200' onClick={handleClick}>increase me</button>

//     </div>

   
//    </>
//   )
// }

// export default App


// ----------------------------------------------------------------------------------------------------------------------------------------------------

//  import React, { useState } from "react";

// const UserProfile = () => {
//   const [user, setUser] = useState({name: "",age: "" });

//   const handleNameChange = () => {
//     setUser(prevUser => ({...prevUser,name: "Sudharsan",age: 21}));
//   };

//   return (
//     <div className="bg-green-500 flex items-center justify-center p-2.5 gap-4 h-50">
//       <h3>Name: {user.name}</h3>
//       <h3>Age: {user.age}</h3>
//       <button className="bg-red-300 rounded text-white" onClick={handleNameChange}>Update Name</button>
//     </div>
//   );
// };

// export default UserProfile;

//----------------------------------------------------------------------------------------------------------------------------


// import React, { useState } from 'react'

// const App = () => {

//   const [count,setCount] = useState(0);

//   const handleClick = () => {
//     setCount(prev => prev+5)
//   }  


//   return (

//     <div className='bg-cyan-700 h-50 flex items-center justify-center gap-5 '>

//       <h1 className='m-4'>Count: {count}</h1>
//       <button className='bg-green-500 rounded-2xl p-1.5' onClick={handleClick}>increase me</button>

//     </div>
    
//   )
// }

// export default App

// ----------------------------------------------------------------------------------------------------------------------------------------------


import React, { useState } from 'react'

const App = () => {

  const [isVisible,setIsVisible] = useState(true);

  const handleClick = () => {
    setIsVisible(prev =>!prev)
  }

  return (
    
    <div className='bg-green-500 h-100 flex items-center justify-center gap-5'>

    <div>
    <h1>Hello:{isVisible && (<p>hello ! I Am Visible</p>)}</h1>
    </div>
     
    <div className='bg-amber-400 p-2 rounded-2xl'>
    <button onClick={handleClick}>Toggle text</button>
    </div>
   
    </div>
    
  )
}

export default App
