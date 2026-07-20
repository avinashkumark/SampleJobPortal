import React from "react";
import "./App.css";

import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import MainLayout from "./layouts/MainLayout";
import JobsPage from "./pages/JobsPage";
import NotFoundPage from "./pages/NotFoundPage";
import JobPage, { jobLoader } from "./pages/JobPage";
import Spinner from "./components/spinner/Spinner";
import AddJobPage from "./pages/AddJobPage";
import EditJobPage from "./pages/EditJobPage";

const App = () => {
  // const userName = "Avinash";
  // const x = 20, y = 30;
  // const cities = ["columnbus","chicago","bloomington","cleveland","cincinati"];
  // const loggedIn = true;
  // return (
  //   <div>
  //     <h1 classNameName="text-3xl font-bold font-mono underline italic capitalize">Hello from Avinash</h1>
  //     <p>{userName}</p>
  //     <p style={{ color: 'red', fontFamily: 'Impact,"Trebuchet MS", Verdana, sans-serif'}}>multiplication of {x} and {y} is {x*y}</p>
  //     <ul>
  //       {cities.map((name, index) => (
  //         <li key={index}>{index+1}. {name}</li>
  //       ))}
  //     </ul>

  //     <ul>
  //       {[...cities.entries()].map(([index, name]) => (
  //         <li key={index}>{index + 1}. {name}</li>
  //       ))}
  //     </ul>
  //     {loggedIn ? <h1>Hello member</h1>: <h1>Hello guest</h1>}
  //     {loggedIn && <h1>Hello member</h1>}
  //   </div>
  // )

  const addNewJob = async (newJob) => {
    console.log("New Job: ", newJob);
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });
    return;
  };

  const editJob = async (editJob) => {
    console.log("edit Job: ", editJob);
    const res = await fetch(`/api/jobs/${editJob.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editJob),
    });
    return;
  };

  const deleteJob = async (jobId) => {
    const res = await fetch(`/api/jobs/${jobId}`, {
      method: "DELETE",
    });
    return;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route
          path="/jobs/:id"
          element={<JobPage deleteJob={deleteJob} />}
          loader={jobLoader}
          hydrateFallbackElement={<Spinner loading={true} />}
        />
        <Route
          path="/edit-job/:id"
          element={<EditJobPage editJob = { editJob } />}
          loader={jobLoader}
          hydrateFallbackElement={<Spinner loading={true} />}
        />
        <Route path="/add-job" element={<AddJobPage addNewJob={addNewJob} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>,
    ),
  );

  return (
    // <div>
    //   <Navbar />
    //   <Overview title='22222' subTitle='66666666'/>

    // </div>
    <RouterProvider router={router} />
  );
};

export default App;
