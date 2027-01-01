import { useState } from 'react'
import './App.css'

function Title() {
return (
<div className="title">
<h1>
Lucas Paprocki  
</h1>
</div>
)
}

function Disc() {
return (
<div className="disc">
<h2>
IST Undergradute | UW - Milwaukee 
</h2>
</div>
)
}

function Link() {
return (
<div className="link">
<h2>
<a href="https://example.com">Link text goes here</a>
<a href="https://example.com">Link text goes here</a>
<a href="https://example.com">Link text goes here</a>
</h2>
</div>
)
}


function Sub() {
return ( 
<div className="sub">	
<>
<Disc/>
<Link/>
</>
</div>
)
}





function Abt() {
return (
<div className="abt">
<h3>
Lucas Paprocki  
</h3>
</div>
)
}



function App() {
return ( 
<>
<Title/>
<Sub/>
<Abt/>
</>
)
}
export default App
