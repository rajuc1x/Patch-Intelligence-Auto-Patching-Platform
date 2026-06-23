import React, { Suspense } from "react";
import ReactDOM from "react-dom";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { ErrorBoundary } from "react-error-boundary"; // Highly recommended library

// 1. Global Styles
import "./index.css"; 

import App from "./App";
import { store } from "./app/store";

// A simple fallback component for crashes
const ErrorFallback = () => <div>Something went wrong. Please refresh.</div>;

// A simple loader for lazy-loaded components
const LoadingSpinner = () => <div>Loading...</div>;

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  React.createElement(
    React.StrictMode,
    null,
    React.createElement(
      ErrorBoundary,
      { FallbackComponent: ErrorFallback },
      React.createElement(
        Provider,
        { store },
        React.createElement(
          BrowserRouter,
          null,
          React.createElement(
            Suspense,
            { fallback: React.createElement(LoadingSpinner, null) },
            React.createElement(App, null)
          )
        )
      )
    )
  )
);