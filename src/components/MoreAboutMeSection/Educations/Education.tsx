import React from 'react'

export default function Education({ dateRange, name, university, description }) {
    return (
        <div className=''>
            <h3 className='text-primary-500 font-bold '>{name}</h3>
            <div className='flex justify-between'>
                <h4>{dateRange}</h4>
                <h4>{university}</h4>
            </div>
            <p>{description}</p>
        </div>
    )
}
