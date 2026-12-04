import type { NextFunction, Request, Response } from 'express';
import axios from 'axios';
import { getEmbedding } from '../services/embeddingEngine.ts';
import {vectorInstance} from '../services/vectorCache.ts'


export async function searchUnsplash(req: Request, res: Response, next: NextFunction) {
  const { query, page } = req.query;
  
  if (!query || String(query).trim() === '') {
    return res.status(400).json({ error: 'Query is required and cannot be empty' });
  }

  try {
    const response = await axios.get('https://api.unsplash.com/search/photos', {
      params: { 
        query: String(query), 
        page: page ? Number(page) : 1,
        per_page: 10 
      },
      headers: { 
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS}` 
      },
      timeout: 10000
    });

    return res.json({
      results: response.data.results || [],
      total: response.data.total || 0,
      total_pages: response.data.total_pages || 0
    });
  } catch (err: any) {
    next(err)
  }
}

export async function searchAndRankUnsplash(req: Request, res: Response, next: NextFunction){
  const {query} = req.query

  try{
    const response = await axios.get('https://api.unsplash.com/search/photos', {
      params: { 
        query: String(query),
        per_page: 20 
      },
      headers: { 
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS}` 
      },
      timeout: 10000
    });

    const mapResponse = response.data.results.map(async (img: any) => {
      const embeddedImg = await getEmbedding(img.urls.raw)
      const vectorImg = vectorInstance.get(img.urls.raw)
      if (!vectorImg){
        console.log("If false: ", vectorImg)
        vectorInstance.set(img.urls.raw, embeddedImg)
      }else{
        console.log("If true: ", vectorImg)
        console.log({...img})
      }
      return {...img, embeddedImg}

    })

    const promiseImage = await Promise.all(mapResponse)

    res.json(promiseImage)

  }catch(err: any){
    next(err)
  }
}
