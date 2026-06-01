
export default function App() {
  const [users,setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' ,"Age" : 30 },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' ,"Age" : 25 },
    { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com' ,"Age" : 35 }
  ]);
  return (
    <div>App</div>
  )
}
