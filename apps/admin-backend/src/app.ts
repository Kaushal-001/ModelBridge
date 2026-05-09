import { Elysia } from "elysia";
import { app as adminAuthApp } from "./modules/adminAuth";
import {app as company} from "./modules/Company";
import {app as models} from "./modules/Models";
import {app as provider} from "./modules/Providers";
import {app as mapping} from "./modules/Mapping";

export const app = new Elysia()
            .use(adminAuthApp)
            .use(company)
            .use(provider)
            .use(mapping)
            .use(models);

export type App = typeof app;

