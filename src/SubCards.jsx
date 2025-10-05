export default function SubCards({oldprice, newprice,title, discription}) {
 return(
      <div style={{height:"300px", width:"250px", border:"2px solid black",  boxSizing:"border-box", borderRadius:"10px",  marginTop:"20px",marginLeft:"5px", backgroundColor:"yellow",}}>
           <div style={{height:"250px", width:"247px", boxSizing:"border-box", borderRadius:"10px ", backgroundColor:"lightblue"}}>
                  <h4 style={{margin:"0px", padding:"10px"}}>{title}</h4>
                  <div style={{height:"150px", width:"200px", border:"2px solid black", margin:"auto", borderRadius:"10px", backgroundColor:"pink"}}>

                  </div>
                  <p>{discription}</p>
           </div>
           <p>oldPrice : <strike>{oldprice}</strike> newPrice : {newprice} </p> 
      </div>
 )
}
 