import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice';

function Tabs() {
    const tabs = ['Photos', 'Videos'];
    const dispatch = useDispatch();
    const activetabval = useSelector((state)=> state.search.activeTab);
    return (
        <div className='flex gap-5 ml-10'>
            {tabs.map(function (elem, idx) {
                return (<button  onClick={() => {
                    dispatch(setActiveTabs(elem));
                }} className={`${activetabval==elem ? 'bg-blue-700':'bg-gray-600'} transition border-2 px-4 py-2 text-xl rounded cursor-pointer outline-none active:scale-95`} key={idx}> {elem} </button>)

            })}
        </div>
    )
}

export default Tabs