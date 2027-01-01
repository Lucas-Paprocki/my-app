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
<a href="https://www.instagram.com/lucaspaprcki/">Instagram</a>
</h2>
<h2>
<a href="www.linkedin.com/in/lucas-paprocki-01a773278">LinkedIn</a>
</h2>
<h2>
<a href="https://github.com/Lucas-Paprocki">GitHub</a>
</h2>
<h2>
<a href="mailto:lucaspaprocki13519@gmail.com">Email</a>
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
