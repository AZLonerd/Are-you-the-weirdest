import React from 'react';

const Percentbar = ({ optionA, optionB }) => {
    const countA = optionA;
    const countB = optionB;

    const total = countA + countB;
    const percentA = total > 0 ? ((countA / total) * 100).toFixed(0) : 0;
    const percentB = 100 - percentA;

    return (
        <div className="w-full">
            <div className="flex justify-between mb-2 text-gray-700 font-medium">
                <span>{countA} people selected A</span>
                <span>{countB} people selected B</span>
            </div>
            <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden mb-2">

                <div
                    className="absolute left-0 top-0 h-full bg-green-500 rounded-l-full transition-all duration-500"
                    style={{ width: `${percentA}%` }}
                ></div>

                <div
                    className="absolute right-0 top-0 h-full bg-blue-500 rounded-r-full transition-all duration-500"
                    style={{ width: `${percentB}%` }}
                ></div>
            </div>


            <p className="text-gray-600 text-sm text-center">
                {percentA}% people pressed first option and {percentB}% people pressed second option
            </p>
        </div>
    );
};

export default Percentbar;
