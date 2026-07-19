import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs, setQuery } from '../redux/features/searchSlice';

function SearchBar() {
    const [text, setText] = useState('')
    const dispatch = useDispatch();
    const submitHandler = () => {
        dispatch(setQuery(text));
        dispatch(setActiveTabs('Photos'));
    }
    
    return (
        <div>
            <form className='flex p-10 gap-5' onSubmit={(e) => {
                e.preventDefault();
                submitHandler(e);
            }}>
                <input type='text' placeholder='Seacrh anythigs....' className='border-2 px-4 py-2 text-xl rounded outline-none w-full' onChange={(e) => {
                    setText(e.target.value);
                }} value={text} />
                <button className='border-2 px-4 py-2 text-xl rounded outline-none active:scale-95 cursor-pointer' type='submit' >Search</button>
            </form>
        </div>
    )
}

export default SearchBar