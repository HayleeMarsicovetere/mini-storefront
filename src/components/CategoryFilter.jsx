//used select to identify the 4 categories (and 'all' categories) as options to filter the products shown
'use client';
export default function CategoryFilter({value, onChange}){
    return (
        <label>
            Category: &nbsp;
            <select value = {value} onChange={e => onChange(e.target.value)}>
                <option>All</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Apparel</option>
                <option>Kitchen Appliances</option>
            </select>
        </label>
    );
}
