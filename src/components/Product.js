import React from "react";

import { Link, Outlet } from "react-router-dom";

export const Product = () => {
  return (
    <>
      <input type="search" placeholder="search  the product " />
      <nav>
        <Link to="Feature">Feature</Link>
        <Link to="New">New</Link>
      </nav>
      <Outlet />
    </>
  );
};
