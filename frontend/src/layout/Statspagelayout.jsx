import React from 'react'


import Commentslayout from './Commentslayout'
import Nextquestionbutton from '../components/ui/Nextquestionbutton'
import Questionstats from './Questionstats'
import useLifeStore from '../pages/Store'
const Statspagelayout = () => {

    const message = useLifeStore(state => state.message)
    return (
        <div>

            <Questionstats message={message} />
            <Commentslayout />

            <Nextquestionbutton />
        </div>

    )
}

export default Statspagelayout