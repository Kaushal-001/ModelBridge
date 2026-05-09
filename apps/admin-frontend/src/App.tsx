
import "./index.css";
import type {App as AppType} from "admin-backend/app"
import {treaty} from "@elysiajs/eden";
import {QueryClientProvider, QueryClient} from "@tanstack/react-query"
import { ElysiaClientContextAdminProvider } from "./providers/Eden";
import {BrowserRouter, Route, Routes, Navigate} from "react-router";
import { Signup } from "./pages/Signup";
import { Signin } from "./pages/Signin";
import { Dashboard } from "./pages/Dashboard";
import { Models } from "./pages/Models";
import { Provider } from "./pages/Provider";
import { Mapping } from "./pages/Mapping";
import { Layout } from "./components/Layout";
import { Toaster } from "react-hot-toast";

const client = treaty<AppType>('http://localhost:4001', {
  fetch: {
    credentials: 'include',
  }
});

const queryClient = new QueryClient()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ElysiaClientContextAdminProvider value={client}>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'oklch(0.20 0.01 260)',
              color: 'oklch(0.90 0.01 260)',
              border: '1px solid oklch(0.28 0.012 260)',
              fontSize: '13px',
            },
          }}
        />
        <BrowserRouter>
          <Routes>
            <Route path="/signin" element={<Signin/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard/>}/>
              <Route path="/models" element={<Models/>}/>
              <Route path="/provider" element={<Provider/>}/>
              <Route path="/mapping" element={<Mapping/>}/>
            </Route>
            <Route path="*" element={<Navigate to="/signin" replace />} />
          </Routes>
        </BrowserRouter>
      </ElysiaClientContextAdminProvider>
    </QueryClientProvider>
  );
}

export default App;
