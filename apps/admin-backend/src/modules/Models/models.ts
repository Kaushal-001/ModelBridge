import { t } from "elysia";

export namespace ModelModel{
    
    export const createModelSchema = t.Object({
        name: t.String(),
        companyId: t.Number(),
        slug: t.String()
    })

    export type createModelSchema = typeof createModelSchema.static;


    export const createModelSchemaResponse = t.Object({
        id: t.Number(),
        message: t.Literal('Model added successfully')
    })

    export type createModelSchemaResponse = typeof createModelSchemaResponse.static;


    export const createModelSchemaFailedResponse = t.Object({
        message: t.Literal('unable to add this model')
    })

    export type createModelSchemaFailedResponse = typeof createModelSchemaFailedResponse.static;


    export const getModelResponse = t.Array(t.Object({
        id: t.Number(),
        name: t.String(),
        slug: t.String(),
        companyId: t.Number(),
        disabled: t.Boolean(),
        deleted: t.Boolean()
    }))

    export type getModelResponse = typeof getModelResponse.static;

    export const updateModelSchema = t.Object({
        disabled:t.Boolean(),
    })

    export type updateModelSchema = typeof updateModelSchema.static;

    export const updateModelSchemaResponse = t.Object({
        message: t.Literal('Model updated successfully')
    })

    export type updateModelSchemaResponse = typeof updateModelSchemaResponse.static;

    export const updateModelSchemaFailedResponse = t.Object({
        message: t.Literal('unable to update model')
    })

    export type updateModelSchemaFailedResponse = typeof updateModelSchemaFailedResponse.static;


    export const deleteModelResponse = t.Object({
        message: t.Literal('model deleted')
    })

    export type deleteModelResponse = typeof deleteModelResponse.static;

    export const deleteModelFailedResponse = t.Object({
        message: t.Literal('unable to delete model')
    })

    export type deleteModelFailedResponse = typeof deleteModelFailedResponse.static;
} 