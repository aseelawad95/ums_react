import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';


export default function Users() {
  const getUser = async () => {
    const response = await axios.get('http://ums12.runasp.net/api/users');
    return response.data;
  }

 const { data, isLoading, isError } =   useQuery({ queryKey: ['users'], queryFn: getUser ,staleTime:1000*60*5});

if(isLoading) return <div>Loading...</div>
if(isError) return <div>Error fetching users</div>



  return (
   <section className='users'>
    {data.users.map((user) => (
      <div key={user.id} className='user-card'>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <Link to={`/users/${user.id}`}>View Details</Link>
      </div>
    ))}
   </section>
  )
}
