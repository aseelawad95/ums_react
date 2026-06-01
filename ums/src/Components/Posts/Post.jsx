import style from "./post.module.css";

export default function Post({post}){
    // const {post} = props;
    return(
     <div className={style.post}>
         <h2>{post.title}</h2>
       </div>

    )
}