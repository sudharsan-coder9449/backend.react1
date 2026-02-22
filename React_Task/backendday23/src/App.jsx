// import Navbar from "./Navbar";
// import Home from "./Home";

// function App() {
//   return (
//     <>
//     <div className="flex items-center justify-center">
//       <Navbar />
//       <Home />
//     </div>
//     </>
//   );
// }

// export default App;


//-----------------------------------------------------------------------------------------------------------------------

//2:

// import { CounterProvider } from "./CounterContext2";
// import Increment from "./Increment2";
// import Display from "./Display2";

// function App() {
//   return (

//     <div >
//     <CounterProvider>
//       <h1 >Global Counter (useContext)</h1>
//       <Increment />
//       <Display />
//     </CounterProvider>
//     </div>
//   );
// }

// export default App;

//----------------------------------------------------------------------------------------------------------------------------------

//3:

// import FocusProvider from "./components/FocusContext";
// import InputComponent from "./components/InputComponent";
// import ButtonComponent from "./components/ButtonComponent";

// const App = () => {
//   return (
//     <FocusProvider>
//       <InputComponent />
//       <ButtonComponent />
//     </FocusProvider>
//   );
// };

// export default App;


//---------------------------------------------------------------------------------------------------------------------------------------------

import { AuthProvider } from "./login/AuthContext";
import Login from "./login/Login";
import Dashboard from "./login/Dashboard";
import { useContext } from "react";
import { AuthContext } from "./login/AuthContext";
import "./App.css"

function AppContent() {
  const { user } = useContext(AuthContext);

  return user ? <Dashboard /> : <Login />;
}

export default function App() {
  return (
    
    <AuthProvider>
      <AppContent />
    </AuthProvider>
    
  );
}

