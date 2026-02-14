import React from 'react'

export default function Certificate({ date, grantedFrom, company, name, degree, description }) {
    return (
        <div className='flex flex-col gap-2'>
            <h3 className='text-primary-500 font-bold'>{name}</h3>
            <div className='flex justify-between'>
                <h4>{grantedFrom}</h4>
                <h4>{company}</h4>
                <h4>{date}</h4>
            </div>
            <p>{description}</p>
        </div>
    )
}
