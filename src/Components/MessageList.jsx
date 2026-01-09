import React from 'react'
import { useState } from 'react'
import axios from 'axios';import { useEffect } from 'react';
import './MessageList.css'
;

const MessageList = ({ refreshTrigger }) => {
    const [messages,setMessages]=useState([]);
   const fetchMessages = async () => {
        try {
            const response = await axios.get("https://darkknight-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json");
            
            let messageList = [];
            for (let messageId in response.data) {
                messageList.push({ id: messageId, ...response.data[messageId] });
            }
            
            messageList.reverse();
            setMessages(messageList.slice(0, 5));
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    }
    useEffect(()=>{
        fetchMessages();
    },[refreshTrigger])
  return (
   <div className='message-container'>
    {messages.length>0 && 
    messages.map(message=>{
        return (
            <div className="message-card">
                <div className="username">{message.name}</div>
                <div className="user-message">{message.message}</div>
            </div>
        )
    })}

   </div>
  )
}

export default MessageList