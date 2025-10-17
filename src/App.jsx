import { useState } from 'react'
import Quiz from './component/quiz'
import Form from './component/Form'
import Ticket from './component/Ticket'
import Accordion from './component/Accordion'
import './App.css'

function App() {

  return (
    <>
      <Quiz></Quiz>
      <Form></Form>
      <Ticket></Ticket>
      <Accordion></Accordion>

    </>
  )
}

export default App
