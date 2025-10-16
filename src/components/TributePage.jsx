import React from 'react'
import tilakImage from "../assets/tilak.jpg";

const TributePage = () => {
  return (
  
    <>
    <hr/>
      <div className="text-color"><h2>INDIA</h2></div>
      <br></br>
      <h1 style={{textAlign:"center"}}>Tribut To Tilak Varma</h1>
      <p style={{textAlign:'center',paddingRight:"100px",paddingLeft:"100px"}}>
        Tilak Varma reacts after reaching half-century against Pakistan in
        Dubai. (PTI Photo) Tilak Varma absorbed immense pressure to play a
        match-winning innings in the Asia Cup 2025 final against Pakistan after
        India had lost three early wickets at the Dubai International Cricket
        Stadium. On a pitch that was tricky for batting, Tilak kept a cool head
        to stitch crucial partnerships with Sanju Samson and Shivam Dube to help
        India overhaul the target of 147 in 19.4 overs. Read more on News18
      </p>
      <img className="image" src={tilakImage} alt="tilak" />
      <h3>Achivements</h3>
      <ul>
        <li></li>
      </ul>
    </>
  )
}

export default TributePage
