//-----------------------------------API Pagination------------------------------------------
// import React from 'react';
// import axios from "axios";
// import { useState,useEffect } from 'react';

// function Pagination() {
//     const[users,setUsers]=useState([]);
//     const[page,setPage]=useState(1);
//     const limit=4;

//     useEffect(()=>{
//         axios.get(`http://localhost:3000/users?_page=${page}&_limit=${limit}`)
//         .then(res=>setUsers(res.data));
//     },[page]);

//   return (
//     <div>

//         <h1>Custom Pagination</h1>

//         <h2>Page-{page}</h2>

//         {users.map(user=>(
//             <p key={user.id}>{user.name}</p>
//         ))}

//         <button onClick={()=>
//             setPage(page-1)}
//             disabled={page===1}>prev
//         </button>

//         <button onClick={()=>setPage(page+1)}
//             disabled={users.length<limit}>Next
//         </button>
        
      
//     </div>
//   )
// }

// export default Pagination





//-------------------------------------Custom Pagination--------------------------
import React from 'react'
import { useState } from 'react'

function Pagination() {
    const [page,setPage]=useState(1);
    const data=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p"];
    const limit=5;

    const start=(page-1)*limit;
    const end=start+limit;

    const items=data.slice(start,end);

  return (
    <div>
        <h1>Pagination</h1>
        <h3>Page={page}</h3>

        {items.map((item,i)=>(
            <p key={i}>{item}</p>
        ))}

        <button onClick={()=>setPage(page-1)} disabled={page===1}>Prev</button>
        <button onClick={()=>setPage(page+1)} disabled={end>=data.length}>Next</button>
      
    </div>
  )
}

export default Pagination
