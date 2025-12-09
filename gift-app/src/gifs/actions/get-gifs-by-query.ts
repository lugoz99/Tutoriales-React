import type {  GiphyResponse } from '../interfaces/giphy.response';
import type { Gif } from '../../mock-data/gif.mock';
import { giphyApi } from '../api/giphy.api';
export const getGifByQuery = async(query:string):Promise<Gif[]>=>{
  const response = await giphyApi<GiphyResponse>('/search',{
    params:{
      q:query,
      limit:10,
    }
  })
  return response.data.data.map( (data) => ({
    id:data.id,
    title:data.title,
    url:data.images.original.url,
    height:Number(data.images.original.height),
    width:Number(data.images.original.width),
  }));
}