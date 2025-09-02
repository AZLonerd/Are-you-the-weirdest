import React from 'react'
import useLifeStore from '../../pages/Store'

const Streak = ({ streak }) => {
    return (
        <div className="flex justify-center items-center">
            <div className="bg-white rounded-2xl shadow-lg px-6 py-4 text-center border border-gray-200">
                <p className="text-lg font-medium text-gray-700">
                    Your weird point is{' '}
                    <span className="text-2xl font-bold text-purple-600 drop-shadow-sm">
                        {streak}
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Streak
