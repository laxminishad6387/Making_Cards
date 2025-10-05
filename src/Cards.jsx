import SubCards from "./SubCards.jsx";

export default function Cards() {
 return(
  <div style={{height:"53vh", width:"52vw", border:"2px solid black",  textAlign:"center" , backgroundColor:"white", boxSizing:"border-box", borderRadius:"10px", boxShadow:"5px 5px 10px grey"}}>
  <h3>Blockbuster Deals on Computer Accessories | Shop Now</h3>
   <div style={{display:"flex", justifyContent:"space-around"}}>
       <SubCards oldprice={12495} newprice={8999} title="Logitech MX Master 35" discription="Advanced Wireless Mouse for Mac
       " />
 <SubCards  oldprice={11900} newprice={9199} title="Apple Pencil (2nd Gen)" discription="Precision Stylus for iPad Pro
       "/>
  <SubCards  oldprice={1599} newprice={899} title="Zebronics" discription="Zeb-Transformer" />
    
   </div>
  </div>
 )
}