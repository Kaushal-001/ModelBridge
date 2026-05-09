import { prisma } from "db";


export abstract class ModelService{
    static async createModel(name: string, companyId: number, slug: string){
        const response = await prisma.model.create({
            data:{
                name,
                companyId,
                slug,
            }
        })

        return response.id
    }

    static async getModel(){
        const response = await prisma.model.findMany()

        return response.map(model => ({
            id: model.id,
            name: model.name,
            slug: model.slug,
            companyId: model.companyId,
            disabled: model.disabled,
            deleted: model.deleted
        }))
    }

    static async updateModel(id: number, disabled: boolean){
        return await prisma.$transaction( async(tx) => {
            const model = tx.model.update({
                where:{
                    id,
                },
                data:{
                    disabled:disabled
                }
            })

            if(disabled === true){
                await prisma.modelProviderMapping.updateMany({
                    where:{
                        modelId: id
                    },
                    data:{
                        disabled: true
                    }
                })
            }
            return model;
        })
    }

    static async deleteModel(id: number){
       return await prisma.$transaction( async(tx) => {
            const model = tx.model.update({
                where:{
                    id,
                },
                data:{
                    deleted:true
                }
            })

            prisma.modelProviderMapping.updateMany({
                where:{
                    providerId: id,
                },
                data:{
                    disabled: true,
                }
            })
       })
    }
}