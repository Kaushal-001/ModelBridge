import {treaty} from "@elysiajs/eden";
import type { App } from "admin-backend/app";
import { createContext, useContext } from "react";


const client = treaty<App>('localhost:4001', {
    fetch:{
        credentials: "include"
    }
})

const ElysiaClientContextAdmin = createContext(client)

export const ElysiaClientContextAdminProvider = ElysiaClientContextAdmin.Provider; 

export const useElysiaClientAdmin = () => {
    const client = useContext(ElysiaClientContextAdmin)
    return client
}