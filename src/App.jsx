import React from 'react'
import Form from './Components/Form'
import MessageList from './Components/MessageList'
import './App.css'
import { useState } from 'react'

const App = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const triggerRefresh = () => {
    setRefreshTrigger(prev => !prev);
  };
 return (
    <div className='app'>
      <div className="shape-1"></div>
      <div className="shape-2"></div>
      
      <div className="main-content">
        <div className="left-column">
          <div className="container">
            <Form onMessageSent={triggerRefresh} />
          </div>
        </div>

        <div className="divider"></div>

        <div className="right-column">
          <MessageList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  )
}

export default App