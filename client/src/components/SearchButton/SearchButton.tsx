import { useSearchStore } from "../../store/useSearchStore"


function SearchButton() {

  const {
    formInput,
    queryModel,
    getFilteredImages,
    blob
  } = useSearchStore()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if(queryModel){
      console.log('DEL MODELO')
      getFilteredImages(queryModel, blob!);
    }else{
      console.log('DEL INPUT')
      getFilteredImages(formInput, blob!);
    }
    
  };

  return (
    <button className='w-full h-20 bg-black' onClick={handleSearch}>
        SearchButton
    </button>
  )
}

export default SearchButton
