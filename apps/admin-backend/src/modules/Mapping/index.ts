import jwt from "@elysiajs/jwt";
import Elysia from "elysia";
import { MappingModel } from "./models";
import { MappingService } from "./service";
// import { ModelService } from "../Model/service";


export const app = new Elysia( {prefix: 'mapping'} )
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .resolve( async({cookie: {auth}, jwt, status}) => {
        if(!auth){
            return status(401)
        }

        const decoded = await jwt.verify(auth.value as string)

        if(!decoded || !decoded.adminId){
            return status(401)
        }
        return{
            adminId: decoded.adminId as string
        }
    })
    .post('/', async( {body, status} )=>{
        try{
            const response = await MappingService.createMapping(Number(body.modelId), Number(body.providerId), body.providerModelName, Number(body.inputTokenCost), Number(body.outputTokenCost))
            return {
                id: response,
                message: "Mapping done"
            }
        }
        catch(e){
            return status(409, {
                message: 'unable to add mapping'
            })
        }
        
    },{
        body: MappingModel.createMappingSchema,
        response:{
            200: MappingModel.createMappingResponseSchema,
            409: MappingModel.createMappingFailedResponseSchema
        }
    })
    .get('/', async() => {
        const response = await MappingService.getMapping()
        return response
    },{
        response:{
            200: MappingModel.getMappingResponse
        }
    })
    .patch('/:id', async({params: {id}, body, status}) => {
        try{
            await MappingService.updateMapping(Number(id), body.disabled)
            return{
                message: 'mapping update successfully',
            }
        }
        catch(e){
            return status(409,{
                message: 'unable to update mapping'
            })
        }
    },{
        body: MappingModel.updateMappingSchema,
        response:{
            200: MappingModel.updateMappingSchemaResponse,
            409: MappingModel.updateMappingSchemaFailedResponse
        }
    })
