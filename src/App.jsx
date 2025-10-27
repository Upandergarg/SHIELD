import React from 'react';
import Header from './components/header';
import Leftbar from './components/leftbar';
import Feed from './components/feed';
import Rightbar from './components/rightbar';
import Login from './components/Login';
import Sign from './components/Sign';
import Sarthi from './components/sarthi';
const App = () => {
  return (
    
      <div className="bg-neutral-100 text-gray-900 text-lg">
      <Header/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-[15rem_1fr] lg:grid-cols-[15rem_1fr_20rem] gap-4">
        <Leftbar/>
        <Feed />
        <Rightbar />
      </div>
      <Sarthi />
 
    </div>
  )
}

export default App
