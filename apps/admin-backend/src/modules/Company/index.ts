import Elysia from "elysia";
import jwt from "@elysiajs/jwt";
import { CompanyModel } from "./models";
import { CompanyService } from "./service";

export const app = new Elysia({ prefix: "company" })
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .resolve(async ({ cookie: { auth }, status, jwt }) => {
        if (!auth) {
            return status(401)
        }

        const decoded = await jwt.verify(auth.value as string)

        if (!decoded || !decoded.adminId) {
            return status(401)
        }

        return {
            adminId: decoded.adminId as string
        }
    })
    .post("/", async( {body, adminId} ) => {
        const response = await CompanyService.createCompany(body.name, body.website)
        return {
            id: response.id,
            message: "Company created"
        }
    },{
        body: CompanyModel.createCompanySchema,
        response:{
            200: CompanyModel.createCompanySchemaResponse
        }
    })
    .get('/', async() => {
        const response = await CompanyService.getCompany()
        return response
    },{
        response: CompanyModel.getCompanySchemaRespose
    })
