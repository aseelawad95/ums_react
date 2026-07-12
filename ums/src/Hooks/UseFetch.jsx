import { useEffect, useState } from 'react';
import axios from 'axios';

export default function UseFetch(url) {
      const [data,setData] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');

 const getUsers = async() =>{
    try{
 const response = await axios.get(url);
     setData(response.data);
     console.log(response.data);
     return response.data;
    }catch(err){
      setError(err);
    }finally{
      setLoading(false);
    }
}


    useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      getUsers();
    }, []);
  return {data,loading,error};
}
