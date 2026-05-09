import {BrowserRouter, Route, Routes} from "react-router";
import "./index.css";
import type { App } from "primary-backend/app";
import {treaty} from "@elysiajs/eden";
import { Signin } from "./pages/Signin";
import { Signup } from "./pages/Signup";
import { Landing } from "./pages/Landing";
import { Credits } from "./pages/Credits";
import { Dashboard } from "./pages/Dashboard";
import { ApiKeys } from "./pages/ApiKeys";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import { ElysiaClientContextProvider } from "./Provider/Eden";
import { Models } from "./pages/Models";
import { Docs } from "./pages/Docs";


const queryClient = new QueryClient()

const client = treaty<App>('http://localhost:3000', {
  fetch: {
    credentials: 'include',
  }
});


export function App() {
  return (
    <QueryClientProvider client = {queryClient}>
      <ElysiaClientContextProvider value={client}>
        <BrowserRouter> 
          <Routes>
            <Route path={"/signin"} element = {<Signin/>} />
            <Route path = {"/signup"} element = {<Signup/>} />
            <Route path = {"/"} element = {<Landing/>} />
            <Route path = {"/credits"} element = {<Credits/>} />
            <Route path = {"/dashboard"} element = {<Dashboard/>} />
            <Route path = {"/api-keys"} element = {<ApiKeys/>} />
            <Route path = {'/models'} element = {<Models/>} />
            <Route path = {'/docs'} element = {<Docs/>} />
          </Routes>
        </BrowserRouter>
      </ElysiaClientContextProvider>
    </QueryClientProvider>
  );
}

export default App;
