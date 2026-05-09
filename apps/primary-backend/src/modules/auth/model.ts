import { t } from 'elysia'

export namespace AuthModel {
    export const signinSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export type signInSchema = typeof signinSchema.static

    export const signinResponseSchema = t.Object({
        message: t.Literal("Signed in successfully"),
    })

    export type signinResponseSchema = typeof signinResponseSchema.static;

    export const signinFailureSchema = t.Object({
        message: t.Literal("Incorrect credentials")
    })

    export type signinFailureSchema = typeof signinFailureSchema.static;

    export const signupSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export type signupSchema = typeof signinSchema.static

    export const signupResponseSchema = t.Object({
        id: t.String(),
    })

    export const signupFailedResponseSchema = t.Object({
        message: t.Literal("Error while signing up")
    })

    export type signupResponseSchema = typeof signinResponseSchema.static;
    export type signupFailedResponseSchema = typeof signupFailedResponseSchema;


    export const profileResponseSchema = t.Object({
        credits: t.Number()
    })
    export type profileResponseSchema = typeof profileResponseSchema.static;


    export const profileResponseErrorSchema = t.Object({
        message: t.Literal("Error while fetching user details")
    })

    export type profileResponseErrorSchema = typeof profileResponseErrorSchema.static;
    
    export const signoutResponseSchema = t.Object({
        message: t.Literal('sign out successfully')
    })

    export type signoutResponseSchema = typeof signoutResponseSchema.static;

    export const signoutFailedResponseSchema = t.Object({
        message: t.Literal('you are not authorized')
    })

    export type signoutFailedResponseSchema = typeof signoutFailedResponseSchema.static;
}