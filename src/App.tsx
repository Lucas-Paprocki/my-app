import { useState } from 'react'
import './App.css'

function Disc() {
return (
<div className="disc">
<h1>
IST Undergradute
<br />
UW - Milwaukee 
</h1>
</div>
)
}

function Title() {
return (
<div className="title">
<h2>
Lucas Paprocki  
</h2>
</div>
)
}


function App() {
return ( 
<>	
<Disc/>
<Title/>
</>
)
}
export default App
