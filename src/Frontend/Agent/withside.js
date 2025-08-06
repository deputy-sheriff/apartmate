import React from 'react';
import AgentSidebar from './Agent_sidebar';
import { Outlet } from 'react-router';

export default (WithSidebar) => {
  return (
    <>
      <AgentSidebar />
      <Outlet />
    </>
  );
};

