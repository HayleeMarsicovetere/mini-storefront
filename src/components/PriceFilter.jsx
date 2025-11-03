// created a filter that takes in a max price (with a placeholder) and sorts products accordingly
'use client';
export default function PriceFilter({value, onChange}){
    return(
        <label>
            Max Price: &nbsp;
            <input
            type= 'number'
            value= '{value}'
            onChange={e => onChange(e.target.value)}
            placeholder="e.g. 600"
            min="0"
            ></input>
        </label>
    );
}