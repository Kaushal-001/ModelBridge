import { t } from "elysia";


export namespace CompanyModel{
    export const createCompanySchema = t.Object({
        name: t.String(),
        website: t.String()
    })

    export type createCompanySchema = typeof createCompanySchema.static

    export const createCompanySchemaResponse = t.Object({
        id: t.Number(),
        message: t.Literal('Company created')
    })

    export type createCompanySchemaResponse = typeof createCompanySchemaResponse.static


    export const getCompanySchemaRespose = t.Array(t.Object({
        id: t.Number(),
        name: t.String(),
        website: t.String(),
        disabled: t.Boolean(),
        deleted: t.Boolean()
    }))

    export type getCompanySchemaRespose = typeof getCompanySchemaRespose.static

}