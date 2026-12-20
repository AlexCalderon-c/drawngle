import type { NextFunction, Request, Response } from 'express';
import axios from 'axios';
import { getEmbedding } from '../services/embeddingEngine.ts';
import {vectorInstance} from '../services/vectorCache.ts'
import { cosineSimilarity } from '../services/vectorMath.ts';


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
        per_page: 30 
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

export async function searchAndRankUnsplash(req: Request & { file?: { buffer: Buffer } }, res: Response, next: NextFunction){
  const {query, page} = req.body

  if (!req.file) {
    return res.status(400).json({ error: 'Image file is required' });
  }

  try{
    const response = await axios.get('https://api.unsplash.com/search/photos', {
      params: { 
        query: String(query),
        page: page ? Number(page) : 1,
        per_page: 30,
        orientation: "portrait"
      },
      headers: { 
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS}` 
      },
      timeout: 10000
    });
          
    const embeddedSnapshot = await getEmbedding(req.file.buffer)

    const mapResponse = await Promise.all(
    response.data.results.map(async (img: any) => {
        let vectorImg = vectorInstance.get(img.urls.raw);
        
        if (!vectorImg) {
          vectorImg = await getEmbedding(img.urls.raw);
          vectorInstance.set(img.urls.raw, vectorImg);
        }

        const imgRankValue = cosineSimilarity(embeddedSnapshot, vectorImg);
        console.log(imgRankValue)

        return { ...img, imgRankValue };
      })
    );
    mapResponse.sort((a, b) => b.imgRankValue - a.imgRankValue)

    res.json(mapResponse)

  }catch(err: any){
    next(err)
  }
}
