import { prisma } from "db";

export abstract class CompanyService{
    static async createCompany(name: string, website: string){
        const response = await prisma.company.create({
            data:{
                name,
                website
            }
        })
        return response
    }

    static async getCompany(){
        const response = await prisma.company.findMany()

        return response.map( company => ({
            id: company.id,
            name: company.name,
            website: company.website,
            disabled: company.disabled,
            deleted: company.deleted
        }))
    }
}