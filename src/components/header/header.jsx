import React from 'react'
import ras1 from '../../assets/Wishlist.png'
import ras2 from '../../assets/Cart1.png'
import ras3 from '../../assets/user.png'
import ser from '../../assets/search.png'
function header() {
  return (
    <>
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", borderBottom:"2px solid silver" }} className="ota">
    <div>
    <h1 style={{fontFamily:"Inter", fontWeight: "700", fontSize:"24px"}} className='logo'>Exclusive</h1>
    </div>
    <div style={{display:"flex", alignItems:"center", gap:"48px"}}>
    <p style={{cursor:"pointer"}}>Home</p>
    <p style={{cursor:"pointer"}}>Contact</p>
    <p style={{cursor:"pointer"}}>About</p>
    <p style={{cursor:"pointer"}}>Sign Up</p>
    </div>

    <div style={{display:"flex", alignItems:"center", gap:"20px"}}>
<input style={{padding:"7px 32px 7px 20px", borderRadius:"5px", border:"none", background: "#F5F5F5", outline:"none"}} placeholder='What are you looking for?' type="text" />
<img style={{position:"absolute" , marginLeft:"182px"}} src={ser} alt="" />
<img style={{cursor:"pointer"}} src={ras1} alt="" />
<img style={{cursor:"pointer"}} src={ras2} alt="" />
<img style={{cursor:"pointer"}} src={ras3} alt="" />
    </div>
    </div>
    </>
  )
}

export default header