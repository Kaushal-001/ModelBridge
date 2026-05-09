import { prisma } from "db";
import { ProviderModel } from "../Providers/models";

export abstract class MappingService{
    static async createMapping(modelId: number, providerId: number, providerModelName: string, inputTokenCost: number, outputTokenCost: number){
        const response = await prisma.modelProviderMapping.create({
            data:{
                modelId,
                providerId,
                providerModelName,
                inputTokenCost,
                outputTokenCost
            }
        })
        return response.id
    }

    static async getMapping(){
        const response = await prisma.modelProviderMapping.findMany()

        return response.map( modelProvider => ({
            id: modelProvider.id,
            modelId: modelProvider.modelId,
            providerId: modelProvider.providerId,
            providerModelName: modelProvider.providerModelName,
            inputTokenCost: modelProvider.inputTokenCost,
            outputTokenCost: modelProvider.outputTokenCost,
            disabled: modelProvider.disabled
        }))
    }

    static async updateMapping(id:number, disabled: boolean){
        if(disabled == false){
            const mapping = await prisma.modelProviderMapping.findUnique({
                where:{
                    id
                },
                include:{
                    provider: true,
                    model: true
                }
            })
            if(!mapping){
                throw new Error("Mapping not found")
            }

            if(mapping.provider.disabled || mapping.provider.deleted){
                throw new Error("Cannot enable: The provider is deleted or disabled")
            }

            if(mapping.model.disabled || mapping.model.deleted){
                throw new Error("Cannot enable: The model is deleted or disabled")
            }
        }

        return await prisma.modelProviderMapping.update({
            where: {
                id,
            },
            data:{
                disabled
            }
        })
    }
}