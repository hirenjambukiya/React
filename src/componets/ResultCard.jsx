import React from 'react'
import { useDispatch } from 'react-redux';
import { addCollections, tostysucess } from '../redux/features/collectionSlice';

function ResultCard({ item }) {
    const dispatch = useDispatch();
    const addCollection = (item)=>{
        dispatch(addCollections(item));
        dispatch(tostysucess('Added Collection !!.'));
    }
    return (
        <div className='w-80 h-80 relative bg-white rounded-xl overflow-hidden border-white border-2'>
            <a href={item.url} target='_blank' className='h-full'>
                {item.type == 'Photo' ? <img className='h-full w-full object-cover object-center' src={item.src} alt='' /> : ''}
                {item.type == 'Video' ? <video className='h-full w-full object-cover object-center' src={item.src} autoPlay loop></video> : ''}
            </a>
            <div id='bottom-title' className=' w-full flex justify-between items-center absolute bottom-0 capitalize px-4 py-2 gap-2'>
                <h2 className='text-white font-bold text-sm h-6 overflow-hidden'>{item.title}</h2>
                <button className='bg-indigo-500 text-white rounded px-2 py-1 font-medium cursor-pointer active:scale-95'
                onClick={()=>{
                    addCollection(item);
                }}
                >Save</button>
            </div>
        </div>
    )
}

export default ResultCard