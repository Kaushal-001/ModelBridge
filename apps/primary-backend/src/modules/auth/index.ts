import { Cookie, Elysia } from "elysia";
import { AuthModel } from "./model";
import { AuthService } from "./service";
import jwt from "@elysiajs/jwt";

export const app = new Elysia({ prefix: "auth" })
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .post("/sign-up", async ({ body, status }) => {
        try {
            const userId = await AuthService.signup(body.email, body.password);
            return {
                id: userId
            }
        } catch(e) {
            console.log(e)
            return status(400, {
                message: "Error while signing up"
            })
        }
    }, {
        body: AuthModel.signupSchema,
        response: {
            200: AuthModel.signupResponseSchema,
            400: AuthModel.signupFailedResponseSchema,
        }
    })
    .post("/sign-in", async ({ jwt, body, status, cookie }) => {
        const { correctCredentials, userId } = await AuthService.signin(body.email, body.password)
        console.log("RESULT:", correctCredentials, userId)
        if (correctCredentials && userId) {
            const token = await jwt.sign({ userId })
            // if (!auth) {
            //     auth = new Cookie("auth", {});
            // }

            cookie.auth.set({
                value: token,
                httpOnly: true,
                maxAge: 7 * 86400,
                path: '/'
            })

            return {
                message: "Signed in successfully"
            }
        } else {
            return status(403, {
                message: "Incorrect credentials"
            })
        }
    }, {
        body: AuthModel.signinSchema,
        response: {
            200: AuthModel.signinResponseSchema,
            403: AuthModel.signinFailureSchema
        }
    })
    .resolve(async ({ cookie: { auth }, status, jwt}) => {
        console.log(auth.value)
        if (!auth) {
            return status(401,"No cookie found")
        }

        const decoded = await jwt.verify(auth.value as string);

        if (!decoded || !decoded.userId) {
            return status(401, "Invalid Session")
        }

        return {
            userId: decoded.userId as string
        }
    })
    .get("/profile", async({ userId, status }) => {
        const userData = await AuthService.getUserDetails(Number(userId));
        if (!userData) {
            return status(400, {
                message: "Error while fetching user details"
            })
        }
        return userData
    }, {
        response: {
            200: AuthModel.profileResponseSchema,
            400: AuthModel.profileResponseErrorSchema
        }
    })
    .post("/sign-out", async({userId, cookie: {auth}, status}) => {
        if(!userId){
            return status(401, {
                message: 'you are not authorized'
            })
        }

        auth.set({
            value: '',
            maxAge: 0,
            path: '/'
        })
    
        return {
            message: 'sign out successfully'
        }
    },{
        response:{
            200: AuthModel.signoutResponseSchema,
            401: AuthModel.signoutFailedResponseSchema
        }
    })