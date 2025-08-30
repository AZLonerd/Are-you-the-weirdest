import React from 'react'

const Percentbar = ({ optionA, optionB }) => {


    const countA = Number(optionA);
    const countB = Number(optionB);

    const total = countA + countB
    const percentA = (countA / total).toFixed(2);
    const percentB = (countB / total).toFixed(2);

    return (
        <div className='flex gap-4'>
            <div>
                
            </div>
            <div>
                {optionA} people selected A
            </div>
            <div>
                {optionB} people selected B
            </div>
        </div>
    )
}

export default Percentbar