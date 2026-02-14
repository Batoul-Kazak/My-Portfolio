import React from 'react'
import { FaStar } from 'react-icons/fa6'

export default function RatingSection({ project }) {
    return (
        <div className="flex gap-2">
            <div className="flex gap-2">
                {Array.from({ length: 5 }).map((star, i) =>
                    i < project.myRating ?
                        <FaStar key={i} className='text-amber-500 w-4 h-5' />
                        :
                        <FaStar key={i} className='text-amber-700 w-4 h-5' />
                )}
            </div>
            <div>
                <p className='text-xs'>{project.myRating}/5</p>
            </div>
        </div>
    )
}
