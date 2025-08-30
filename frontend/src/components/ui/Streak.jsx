import React from 'react'

import useLifeStore from '../../pages/Store'
const Streak = ({ streak }) => {

    return (
        <div>
            <p>your streak is <span>{streak}</span></p>
        </div>
    )
}

export default Streak