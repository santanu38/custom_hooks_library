
export default function useToggle(initialValue){
  const [value,setValue]=useState(initialValue);
  const toggle=()=>{
    setValue(prevState=>!prevState);
  }
  const setTrue=()=>{
    setValue(true);
  }
  const setFalse=()=>{
    setValue(false);
  }
    return {
        value,
        toggle,
        setTrue,
        setFalse
    };
}