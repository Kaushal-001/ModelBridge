import { t } from "elysia";

export namespace ProviderModel{
    export const createProviderSchema = t.Object({
        name: t.String(),
        website: t.String()
    })

    export type createProviderSchema = typeof createProviderSchema.static;

    export const createProviderResponseSchema = t.Object({
        message: t.Literal("Provider created successfully")
    })

    export type createProviderResponseSchema = typeof createProviderResponseSchema.static;
    
    export const createProviderFailureSchema = t.Object({
        message: t.Literal("Error while creating provider")
    })

    export type createProviderFailureSchema = typeof createProviderFailureSchema.static;

    export const getProviderResponseSchema = t.Array(t.Object({
        id: t.Number(),
        name: t.String(),
        website: t.String(),
        disabled: t.Boolean(),
        deleted: t.Boolean()
    }))

    export type getProviderResponseSchema = typeof getProviderResponseSchema.static;

    export const updateProviderSchema = t.Object({
        disabled: t.Boolean()
    })

    export type updateProviderSchema = typeof updateProviderSchema.static;

    export const updateProviderSchemaResponse = t.Object({
        message: t.Literal('Provider updated')
    })

    export type updateProviderSchemaResponse =typeof updateProviderSchemaResponse.static;

    export const updateProviderSchemaFailedResponse = t.Object({
        message: t.Literal('unable to update provider')
    })

    export type updateProviderSchemaFailedResponse = typeof updateProviderSchemaFailedResponse.static;


    export const deleteProviderResponse = t.Object({
        message: t.Literal('provider deleted')
    })
    export type deleteProviderResponse = typeof deleteProviderResponse.static;

    export const deleteProviderFailedResponse = t.Object({
        message: t.Literal('unable to delete provider')
    })
    export type deleteProviderFailedResponse = typeof deleteProviderFailedResponse.static;
}