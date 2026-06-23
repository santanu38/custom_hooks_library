//impplemt example of useDebounce hook in search component
import React from 'react'
import useDebounce from '../hooks/useDebounce';
const SearchComponent = () => {
    const [search, setSearch] = useState("");
   const debouncedSearch = useDebounce(search, 500);
   useEffect(()=>{
     if(!debouncedSearch) return;
     fetchUser(debouncedSearch);
   },[debouncedSearch])
  return (
    <div>SearchComponent</div>
  )
}

export default SearchComponent