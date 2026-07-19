import React from 'react'
import SearchBar from '../componets/SearchBar'
import Tabs from '../componets/Tabs'
import ResultGrid from '../componets/ResultGrid'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Navbar from '../componets/Navbar'

function HomePage() {
    const query = useSelector((state) => state.search.query);
    return (
        <div>
            <Navbar></Navbar>
            <SearchBar></SearchBar>
            {query != '' ? <div><Tabs />
                <ResultGrid /></div> : ''}

        </div>
    )
}

export default HomePage