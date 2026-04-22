"use server"

import {prisma} from "@/lib/db";

export const getPosts = async () => {
    return await prisma.post.findMany();
};

export const createPost = async (title, content) => {
    const post = await prisma.post.create({
        data: {
            title: title,
            content: content
        },
    });

    return {
        success: true,
        data: post
    };
};

export async function createPostAction(formData) {
    const title = formData.get('title');
    const content = formData.get('content');

    await prisma.post.create({
        data: { title, content }
    });
}