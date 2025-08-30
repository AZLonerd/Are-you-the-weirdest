import React from 'react';
import { MdStar } from 'react-icons/md';
import useLifeStore from '../../pages/Store';

const LifeLeft = ({ lives }) => {
    const totalLives = 5;

    return (
        <div style={{ display: 'flex', gap: '5px' }}>
            {[...Array(totalLives)].map((_, index) => (
                <MdStar
                    key={index}
                    size={30}
                    color={index < lives ? 'gold' : 'lightgrey'}
                />
            ))}
        </div>
    );
};

export default LifeLeft;
