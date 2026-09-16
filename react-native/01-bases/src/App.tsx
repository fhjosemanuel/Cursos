import "./App.css";
//import { UsersPage } from "./components/UsersPage";
//import { LoginPage } from "./components/LoginPage";
import { AuthProvider } from "./context/AuthProvider";
//import { Counter } from "./components/Counter";
//import { BasicFunctions } from "./typescript/BasicFunctions";
//import { ObjectLiterals } from "./typescript/ObjectLiterals";
//import { BasicTypes } from "./typescript/BasicTypes";
import { FormsPage } from "./components/FormsPage";

function App() {
  return (
    <AuthProvider>
      <div className="flex flex-col justify-center items-center h-svh">
        <h1 className="text-4xl">React + TS</h1>
        {/*<BasicTypes />*/}
        {/*<ObjectLiterals />*/}
        {/* <BasicFunctions /> */}
        {/* <Counter /> */}
        {/* <LoginPage /> */}
        {/* <UsersPage /> */}
        <FormsPage />
      </div>
    </AuthProvider>
  );
}

export default App;
