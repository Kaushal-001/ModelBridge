import Elysia, { Cookie } from "elysia";
import jwt from "@elysiajs/jwt";
import { AdminAuthModel } from "./models";
import { AdminAuthService } from "./service";

export const app = new Elysia({ prefix: "admin-auth" })
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .post("/sign-up", async ({ body, status }) => {
        try {
            const admin = await AdminAuthService.signUp(body.email, body.password);
            return {
                message: "Admin signed up successfully"
            }
        } catch(e) {
            return status(400, {
                message: "Error while signing up"
            })
        }
    },{
        body: AdminAuthModel.signUpSchema,
        response: {
            200: AdminAuthModel.signUpResponseSchema,
            400: AdminAuthModel.signUpFailureSchema
        }
    })
    .post("/sign-in", async ({ body, status, jwt, cookie }) => {
        const { correctCredentials, adminId } = await AdminAuthService.signIn(body.email, body.password);
        if (correctCredentials && adminId) {
            const token = await jwt.sign({ adminId })
            // if(!auth){
            //     auth = new Cookie("auth", {})
            // }
            cookie.auth.set({
                value:token,
                httpOnly: true,
                maxAge: 7*86400,
                path: '/'
            })

            return {
                message: "Admin logged in successfully"
            }
        }
        else{
            return status(401,{
                message: 'Invalid credentials of Admin'
            })
        }
        
        
    },{
        body: AdminAuthModel.signInSchema,
        response: {
            200: AdminAuthModel.signInResponseSchema,
            401: AdminAuthModel.signInFailureSchema
        }
    })
    .resolve(async ({ cookie: { auth }, status, jwt }) => {
        if (!auth) {
            return status(401)
        }

        const decoded = await jwt.verify(auth.value as string);
        if (!decoded || !decoded.userId) {
            return status(401)
        }

        return {
            userId: decoded.userId as string
        }
    })