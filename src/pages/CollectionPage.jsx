import React from 'react'
import Navbar from '../componets/Navbar'
import { clearCollections, collectionSlice, tostysucess } from '../redux/features/collectionSlice'
import { useDispatch, useSelector } from 'react-redux'
import store from '../redux/store';
import CollectionCard from '../componets/CollectionCard';
import { Link, Links } from 'react-router-dom';
function collectionPage() {
    const dispatch = useDispatch();
    const collection = useSelector((state) => state.collections.items);
    const clearAll = ()=>{
        dispatch(clearCollections());
        dispatch(tostysucess('Your collection has been cleared.'));
    }
    return (
        <div>
            <Navbar></Navbar>
            {collection.length > 0 ?
                <div className='overflow-hidden'>
                    <div className='flex justify-between p-5 gap-2'>
                        <div className='text-4xl'>Your Collections:</div>
                        <div><button onClick={()=>{
                            clearAll();
                        }} className='bg-red-700 px-4 py-1 rounded-xl cursor-pointer active:scale-95'  >Clear All</button></div>
                    </div>
                    <div className='flex flex-wrap overflow-auto p-10 gap-12 justify-start'>
                        {collection.map((item, idx) => {

                            return <div key={idx}>
                                <CollectionCard item={item}></CollectionCard>
                            </div>
                        })}
                    </div>
                </div>

                :
                <div className='text-center py-10 text-3xl'>
                    You have no collection. <Link to='/' className='text-blue-700'>Add your's collection.</Link>
                </div>
            }

        </div>
    )
}

export default collectionPage