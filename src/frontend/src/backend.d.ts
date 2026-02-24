import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: bigint;
    categories: Array<string>;
    title: string;
    content: string;
    author: string;
    publicationDate: Time;
    excerpt: string;
}
export type Time = bigint;
export interface backendInterface {
    addBlogPost(title: string, content: string, excerpt: string, author: string, categories: Array<string>): Promise<bigint>;
    getAllPosts(): Promise<Array<BlogPost>>;
    getCategories(): Promise<Array<string>>;
    getPostsByCategory(category: string): Promise<Array<BlogPost>>;
    initializeSamplePosts(): Promise<void>;
    searchPosts(queryText: string): Promise<Array<BlogPost>>;
}
