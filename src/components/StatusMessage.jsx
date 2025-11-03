//shows messages for problems such as loading, error and empty filters
'use client';
export default function StatusMessage({loading, error, empty}){
    if (loading) return <p>Loading...</p>;
    if (error) return <p role='alert'>{error}</p>;
    if (empty) return <p>No products match your filters</p>;
    return null;
}