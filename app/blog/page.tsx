import React from 'react'
import Link from 'next/link';
export default function BlogPage() {

    const blogPosts = [
        { id:'1', title: 'react'},
        { id: '2', title: 'node'},
        { id: '3', title: 'express'}
    ];
  return (
    <div>
      <h1>Blog</h1>
      {blogPosts.map((post) => (
        <Link key={post.id} href={`/blog/${post.id}`}>
          <h2>{post.title}</h2>
        </Link>
      ))}
    </div>
  )
}
