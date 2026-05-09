interface BlogPageProps {
   params: { id: string };
  }


  const blogPosts :Record<string, { title: string; content: string }> = {
        '1': { title: 'react', content: 'This is the content of the react blog post.' },
        '2': { title: 'node', content: 'This is the content of the node blog post.' },
        '3': { title: 'express', content: 'This is the content of the express blog post.' },
    };
  export default async function BlogPostPage({ params }: BlogPageProps) {
   const {id} = await params;
    const blogPost = blogPosts[id];
    
    if (!blogPost) {
      return (
        <div>
          <h1>Blog Post Not Found</h1>
          <p>The blog post with id "{id}" does not exist.</p>
        </div>
      );
    }
    
    return (
      <div>
        <h1>{blogPost.title}</h1>
        <p>{blogPost.content}</p>
        <p>Router parameter URL:{id}</p>
      </div>
    );
  }