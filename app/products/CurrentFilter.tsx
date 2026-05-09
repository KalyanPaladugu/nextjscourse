'use client';
import {useSearchParams} from "next/navigation";

export default function CurrentFilter() {
    const searchParams = useSearchParams();
    const category = searchParams.get('category');
    const sort = searchParams.get('sort');
    return (
        <div>
            <h2>Current Filter</h2>
            <p>Category: {category || 'All'}</p>
            <p>Sort: {sort || 'Default'}</p>
        </div>
    );
}