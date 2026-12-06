import { useSearchStore } from "../../store/useSearchStore"
import { getBlob } from "../../utils/snapshot";


function SearchButton() {

  const {
    formInput,
    searchImages,
    queryModel,
    getFilteredImages,
    canvas
  } = useSearchStore()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const canvasSnapshot = await getBlob(canvas!)
    console.log(canvasSnapshot)

    if(queryModel){
      console.log('DEL MODELO')
      getFilteredImages(queryModel, canvasSnapshot!);
    }else{
      console.log('DEL INPUT')
      getFilteredImages(formInput, canvasSnapshot!);
    }
    
  };

  return (
    <button className='w-full h-20 bg-black' onClick={handleSearch}>
        SearchButton
    </button>
  )
}

export default SearchButton
