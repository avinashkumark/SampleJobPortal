import React from "react";
import Overview from "../components/overview/Overview";
import SearchOptions from '../components/searchoptions/SearchOptions'
import Joblistings from '../components/joblistings/Joblistings'
import ViewAllJobs from '../components/viewalljobs/ViewAllJobs'

const HomePage = () => {
  return (
    <>
      <Overview title="22222" subTitle="66666666" />
      <SearchOptions />
      <Joblistings isHome = {true}/>
      <ViewAllJobs />
    </>
  );
};

export default HomePage;
