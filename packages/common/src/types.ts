import {z} from 'zod';

export const CreateUserSchema = z.object({
    username:z.string().min(3).max(20),
    password:z.string().min(6),
    name:z.string().min(3).max(12),
})

export const SignInSchema = z.object({
    username:z.string().min(3).max(20),
    password:z.string().min(6),
})

export const CreateRoomSchema =z.object({
    roomName:z.string().min(3).max(20),
})