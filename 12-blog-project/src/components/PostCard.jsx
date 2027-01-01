import React from 'react'
import appwriteService from '../appwrite/config'
import {link} from React

function PostCard({$id, title, featuredImage}) {
  return (
    <Link to={`/post/${$id}`}>
        <div className='rounder-xl p-4 bg-grey-400 w-full'>
            <div className='w-full mb-4 justify-center'>
                <img src={appwriteService.getFilePreview(featuredImage)} alt={title} className='rounded-xl'/>
            </div>
            <h2
            className='text-2xl font-bold'>
                {title}
            </h2>
        </div>
    </Link>
  )
}

export default PostCard