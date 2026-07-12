import axios from "axios";
import { useParams } from "react-router-dom"
import { useQuery } from '@tanstack/react-query';

export default function UserDetails() {
    const {id} = useParams();

    const getDetails = async ()=>{
        const response = await axios.get(`http://ums12.runasp.net/api/users/${id}`);
        return response.data.data;
    }

    const {data, isLoading, isError} = useQuery({queryKey:['user', id], queryFn:getDetails});

    if(isLoading) return <div>Loading...</div>
    if(isError) return <div>Error fetching user details</div>
  return (
    <div>UserDetails
      <h2>Name : {data.name}</h2>
      <p>Email : {data.email}</p>
        <p>Age : {data.age}</p>
    </div>
   
  )
}
