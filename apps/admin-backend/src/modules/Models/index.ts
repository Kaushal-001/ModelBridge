import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { ModelModel } from "./models";
import { ModelService } from "./service";

export const app = new Elysia( {prefix: "/models"} )
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .resolve( async({cookie: {auth}, jwt, status})=> {
        if(!auth){
            return status(401)
        }

        const decoded =await jwt.verify(auth.value as string)

        if(!decoded || !decoded.adminId){
            return status(401)
        }

        return{
            adminId: auth.value as string
        }
    })
    .post('/', async({body, status}) =>{
        try{
            const response =await ModelService.createModel(body.name, Number(body.companyId), body.slug)
            return {
                id: response,
                message: 'Model added successfully'
            }
        }
        catch(e){
            return status(401, {
                message: 'unable to add this model'
            })
        }

    },{
        body: ModelModel.createModelSchema,
        response:{
            200: ModelModel.createModelSchemaResponse,
            401: ModelModel.createModelSchemaFailedResponse
        }
    })
    .get('/', async() => {
        const response = await ModelService.getModel()
        return response
    },{
        response:{
            200: ModelModel.getModelResponse
        }
    })
    .patch('/:id',async({params: { id }, status, body}) => {
        try{
            await ModelService.updateModel(Number(id), Boolean(body.disabled))
            return {
                message: 'Model updated successfully'
            }
        }
        catch(e){
            return status(409,{
                message: 'unable to update model'
            })
        }
    },{
        body: ModelModel.updateModelSchema,
        response:{
            200: ModelModel.updateModelSchemaResponse,
            409: ModelModel.updateModelSchemaFailedResponse
        }
    })
    .delete('/:id', async({params: {id}, status})=> {
        try{
            await ModelService.deleteModel(Number(id))
            return {
                message: 'model deleted'
            }
        }
        catch(e){
            return status(409, {
                message: 'unable to delete model'
            })
        }
        
        
    },{
        response:{
            200:ModelModel.deleteModelResponse,
            409:ModelModel.deleteModelFailedResponse
        }
    })