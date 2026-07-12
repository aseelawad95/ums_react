
export default function Create() {
    const nameRef = useRef();
    const emailRef = useRef();
    const ageRef = useRef();
  return (
    <>
    <div>Create</div>
    <form>
        <div>
            <label>Name</label>
            <input type="text" name="name" ref={nameRef}/>
        </div>
        <div>
            <label>Email</label>
            <input type="email" name="email" ref={emailRef}/>
        </div>
        <div>
            <label>Age</label>
            <input type="number" name="age" ref={ageRef}/>
        </div>
        <button type="submit">Create User</button>
    </form>
    </>
  )
}
