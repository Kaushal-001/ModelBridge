import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { ProviderModel } from "./models";
import { ProviderService } from "./service";

export const app = new Elysia( {prefix: 'providers' })
    .use(
        jwt({
            name:'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .resolve(async({cookie: {auth}, jwt, status}) => {
        if(!auth){
            return status(401)
        }

        const decoded =await jwt.verify(auth.value as string)

        if(!decoded || !decoded.adminId){
            return status(401)
        }

        return {
            adminId: auth.value as string
        }
    })
    .post('/', async({body, status})=> {
        try{
            const response = await ProviderService.createProvider(body.name, body.website)
            return {
                id: response.id,
                message: "Provider created successfully"
            }
        }
        catch(e){
            return status(401, {
                message: "Error while creating provider"
            })
        }
    },{
        body: ProviderModel.createProviderSchema,
        response: {
            200: ProviderModel.createProviderResponseSchema,
            401: ProviderModel.createProviderFailureSchema
        }
    })
    .get('/', async() => {
        const response = await ProviderService.getProvider()
        return response
    },{
        response: {
            200: ProviderModel.getProviderResponseSchema
        }
    })
    .patch('/:id', async({params: {id}, body, status}) => {
        try{
            await ProviderService.updateProvider(Number(id), Boolean(body.disabled))
            return {
                message: 'Provider updated'
            }
        }
        catch(e){
            return{
                message:'unable to update provider'
            }
        }
        
    },{
        body: ProviderModel.updateProviderSchema,
        response:{
            200: ProviderModel.updateProviderSchemaResponse,
            409: ProviderModel.updateProviderSchemaFailedResponse
        }
    })
    .delete('/:id', async({params: {id}, status}) => {
        try{
            await ProviderService.deleteProvider(Number(id))
            return {
                message: 'provider deleted'
            }
        }
        catch(e){
            return status(409, {
                message: 'unable to delete provider'
            })
        }
        
    },{
        response:{
            200: ProviderModel.deleteProviderResponse,
            409: ProviderModel.deleteProviderFailedResponse
        }
    })