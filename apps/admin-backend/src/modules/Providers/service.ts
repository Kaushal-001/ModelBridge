import { prisma } from "db";

export abstract class ProviderService{
    static async createProvider(name: string, website: string): Promise<{id: number}> {
        const response = await prisma.provider.create({
            data: {
                name,
                website
            }
        })
        return { id: response.id }
    }
    
    static async getProvider(){
        const response = await prisma.provider.findMany()

        return response.map(provider => ({
            id: provider.id,
            name: provider.name,
            website: provider.website,
            disabled: provider.disabled,
            deleted: provider.deleted
        }))
    }

    static async updateProvider(id: number, disabled: boolean){
        return await prisma.$transaction( async(tx) => {

            const provider = await tx.provider.update({
                where: {id},
                data:{disabled}
            })

            if(disabled === true){
                await tx.modelProviderMapping.updateMany({
                    where:{
                        providerId: id,
                        disabled: false
                    },
                    data:{
                        disabled: true
                    }
                })
            }

            return provider
        })
    }

    static async deleteProvider(id: number){
        return await prisma.$transaction( async(tx) => {
            const provider = await tx.provider.update({
                where:{
                    id
                },
                data:{
                    deleted: true
                }
            })

            tx.modelProviderMapping.updateMany({
                where:{
                    providerId: id
                },
                data:{
                    disabled:true
                }
            })
        })
    }
}