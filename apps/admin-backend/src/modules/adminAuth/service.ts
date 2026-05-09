import { prisma } from "db";

export abstract class AdminAuthService{
    static async signIn(email: string, password: string): Promise<{correctCredentials: boolean, adminId?: string}> {
        const admin = await prisma.admin.findFirst({
            where: {
                email
            }
        })
        if (!admin) {
            return { correctCredentials: false }
        }

        if (!await Bun.password.verify(password, admin.password)) {
            return { correctCredentials: false }
        }

        return { correctCredentials: true, adminId: admin.id.toString() }
    }

    static async signUp(email: string, password: string): Promise<{adminId?: string}> {
        const admin = await prisma.admin.create({
            data: {
                email,
                password: await Bun.password.hash(password)
            }
        })
        return { adminId: admin.id.toString() }
    }
}