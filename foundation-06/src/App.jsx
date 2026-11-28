import { useState } from 'react'
import './App.css'
import ManualForm from './ManualForm'
import HookForm from './hookForm'

function App() {
  const [tab, setTab] = useState('manual')

  return (
    <>

      <div>
        <div className='shell'>
          <h1>Job Application</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus, quae!
          </p>
        </div>
        <div className='tab'>
          <button style={{ margin: '0 6px' }} onClick={() => setTab('manual')}>Manual</button>
          <button style={{ margin: '0 6px' }} onClick={() => setTab('rhf')}>  React Hook Form</button>
        </div>
        <h1>Getting Start with React</h1>
        {tab === 'manual' ? <ManualForm /> : <HookForm />}
           
      </div>
    </>
  )
}

export default App
