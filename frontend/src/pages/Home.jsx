import React, { useState } from 'react'
import Navbar from '../components/navbar'
import Questionlayout from '../layout/Questionlayout'
import Lifeleft from '../components/Lifeleft/Lifeleft'

import Questionstats from '../layout/Questionstats'
import useLifeStore from './Store'
import Streak from '../components/ui/Streak'

const Home = () => {
  const [ifpercentagewithinrange, setpercentagewithinrange] = useState(null)
  const [iflifeshoulddecrease, setiflifeshoulddecrease] = useState(false)

  const amountlife = useLifeStore(state => state.lives)
  const streak = useLifeStore(state => state.streak)
  const setStreak = useLifeStore(state => state.setStreak)
  const showStats = useLifeStore(state => state.showquestionStats);

  return (
    <div className='h-screen'>
      <div>
        <Navbar />
        <Lifeleft lives={amountlife} />
      </div>
      <Streak streak={streak} />
      {showStats && <Questionstats
        ifpercentagewithinrange={ifpercentagewithinrange}
        iflifeshoulddecrease={iflifeshoulddecrease}
      />}


      <Questionlayout setpercentagewithinrange={setpercentagewithinrange} setiflifeshoulddecrease={setiflifeshoulddecrease} setStreak={setStreak} />

    </div>
  )
}

export default Home
