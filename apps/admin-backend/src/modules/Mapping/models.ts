import { t } from "elysia";

export namespace MappingModel {
    export const createMappingSchema = t.Object({
        modelId: t.Number(),
        providerId: t.Number(),
        providerModelName: t.String(),
        inputTokenCost: t.Number(),
        outputTokenCost: t.Number()
    })

    export type createMappingSchema = typeof createMappingSchema.static;

    export const createMappingResponseSchema = t.Object({
        id: t.Number(),
        message: t.Literal('Mapping done')
    })

    export type createMappingResponseSchema = typeof createMappingResponseSchema.static;

    export const createMappingFailedResponseSchema = t.Object({
        message: t.Literal('unable to add mapping')
    }) 

    export type createMappingFailedResponseSchema = typeof createMappingFailedResponseSchema;


    export const getMappingResponse = t.Array(t.Object({
        id: t.Number(),
        modelId: t.Number(),
        providerId: t.Number(),
        providerModelName: t.String(),
        inputTokenCost: t.Number(),
        outputTokenCost: t.Number(),
        disabled: t.Boolean()
    }))

    export type getMappingResponse = typeof getMappingResponse.static;

    export const updateMappingSchema =t.Object({
        disabled: t.Boolean()
    })

    export type updateMappingSchema = typeof updateMappingSchema.static;

    export const updateMappingSchemaResponse = t.Object({
        message: t.Literal('mapping update successfully')
    })

    export type updateMappingSchemaResponse = typeof updateMappingSchemaResponse.static;

    export const updateMappingSchemaFailedResponse = t.Object({
        message: t.Literal('unable to update mapping')
    })

    export type updateMappingSchemaFailedResponse = typeof updateMappingSchemaFailedResponse.static;


}