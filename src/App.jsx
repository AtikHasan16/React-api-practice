import { Suspense } from "react";
import "./App.css";
// import { add } from "./main";
import BigTech from "./BigTech";

// const addition = add(10, 2);
// console.log(addition);

function App() {
  const companyDataPromise = fetch("../public/company.json").then((res) =>
    res.json()
  );


  
  return (
    <>
      <Suspense fallback={<h1>Company Data is Loading...</h1>}>
        <BigTech companyDataPromise={companyDataPromise}></BigTech>
      </Suspense>
    </>
  );
}

export default App;
