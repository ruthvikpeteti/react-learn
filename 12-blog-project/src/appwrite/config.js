import conf from "../conf/conf";
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service{
    client = new Client()
    databases;
    bucket;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId)

        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }

    async createPost({title, slug, content, featureImage, status, userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug,
                {title, slug, content, featureImage, status, userId}
            )
        } catch (error) {
            console.log("Appwrite service :: createPost :: error", error);             
        }
    }

    async updatePost({title, slug, content, featureImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug,
                {title, content, featureImage, status}
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);             
        }
    }

    async deletePost(slug){
        try {
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error", error);        
            return false     
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
            conf.appwriteDatabaseID,
            conf.appwriteCollectionID,
            slug
            )
        } catch (error) {
            console.log("Appwrite service :: getPost :: error", error);        
            return false
        }
    }

    async getPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
            conf.appwriteDatabaseID,
            conf.appwriteCollectionID,
            queries
            )
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error);        
            return false
        }
    }

    //file upload

    async uploadFile(file){
        try{
            return await this.bucket.createFile(
                conf.appwriteBucketID,
                ID.unique(),
                file
            )
        } catch(error){
            console.log("Appwrite service :: uploadFile :: error", error);        
            return false
        }
    }

    async deleteFile(fileID){
        try{
            await this.bucket.deleteFile(
                conf.appwriteBucketID,
                fileID
            )
            return true
        } catch(error){
            console.log("Appwrite service :: deleteFile :: error", error);        
            return false
        }
    }

    getFilePreview(fileID){
        return this.bucket.getFilePreview(
            conf.appwriteBucketID,
            fileID
        )
    }
}

const service = new Service()

export default service;