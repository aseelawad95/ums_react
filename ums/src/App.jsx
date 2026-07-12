// import UseFetch from './Hooks/UseFetch';

import { RouterProvider } from "react-router-dom";
import router from './router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// export default function App() {

//   const {data, loading, error} = UseFetch('http://ums12.runasp.net/api/users');

//     if(loading) return <div>Loading .....</div>
//    if(error) return <div>{error}</div>

//   return (
//     <>
//     <section>
//       <div>
//         <h1>Users List</h1>
//         <ul>
//           {data.users.map((user) => (
//             <li key={user.id}>
//               <strong>{user.name}</strong> - {user.email}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//     </>
//   )
// }

import{ ReactQueryDevtools } from '@tanstack/react-query-devtools';

export default function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
