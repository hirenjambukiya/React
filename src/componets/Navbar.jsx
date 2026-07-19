import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className='flex justify-between text-center p-5 bg-blue-900 font-semibold text-lg'>
            <div>
                <Link to='/'>Media Search</Link>
            </div>
            <div className='flex gap-3'>
                <Link to='/'>Home</Link>
                <Link to='/collection'>Collection</Link>
            </div>

        </div>
    )
}

export default Navbar