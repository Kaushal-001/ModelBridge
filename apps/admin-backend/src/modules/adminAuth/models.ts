import { t } from "elysia";

export namespace AdminAuthModel {
    export const signInSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export type signInSchema = typeof signInSchema.static;

    export const signInResponseSchema = t.Object({
        message: t.Literal("Admin logged in successfully")
    })

    export type signInResponseSchema = typeof signInResponseSchema.static;

    export const signInFailureSchema = t.Object({
        message: t.Literal("Invalid credentials of Admin")
    })

    export type signInFailureSchema = typeof signInFailureSchema.static;

    export const signUpSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export type signUpSchema = typeof signUpSchema.static;

    export const signUpResponseSchema = t.Object({
        message: t.Literal("Admin signed up successfully")
    })
    export type signUpResponseSchema = typeof signUpResponseSchema.static;

    export const signUpFailureSchema = t.Object({
        message: t.Literal("Error while signing up")
    })

    export type signUpFailureSchema = typeof signUpFailureSchema.static;
}