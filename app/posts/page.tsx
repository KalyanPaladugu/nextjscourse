export default async function Posts(){
    const res=await fetch('https://jsonplaceholder.typicode.com/post');
    const posts=await res.json();

    return(
        <div>
            <h1>Posts</h1>
            {posts.map((post: { id: number; title: string })=>(
                <div key={post.id}>
                    <h2>{post.title}</h2>
                </div>
            ))}
        </div>
    )
}


