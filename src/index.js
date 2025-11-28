import React from "react";
import { createRoot } from "react-dom/client";
//import App from "./App";
import "./App.css";
//import App from "./all-in-one-app/App"; //All in one app (original)
//import AppMy from "./all-in-one-app/AppMy"; // Second try
//import AppMy2 from "./all-in-one-app/AppMy2"; // Third try
import MyApp from "./MyApp";

const root = createRoot(document.getElementById("root"));
root.render(<MyApp />);
