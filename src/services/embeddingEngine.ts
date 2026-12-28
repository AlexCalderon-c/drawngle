import { pipeline, RawImage } from "@xenova/transformers"
import { Buffer } from "buffer"

const extractor = await pipeline('image-feature-extraction', 'Xenova/clip-vit-base-patch32')

export const getEmbedding = async (input: Buffer | string): Promise<number[] | Float32Array> => {
    let imageValue: Buffer | string = input

    if (Buffer.isBuffer(input)){
        const unit8 = new Uint8Array(input)
        const blob = new Blob([unit8], {type: 'image/png'})
        const rawImage = await RawImage.fromBlob(blob)
        const output = await extractor(rawImage)
        const arrayValue = Array.from(output.data)
        const fl32array = new Float32Array(arrayValue)
        return fl32array
    }else{
        const output = await extractor(input)
        const arrayValue = Array.from(output.data)
        const fl32array = new Float32Array(arrayValue)
        return fl32array
    }
    
    
}