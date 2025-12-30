import React from 'react'
import Heading from '../../Atoms/Heading/Heading'
import Paragraph from '../../Atoms/Paragraph/Paragraph'
import work from "../../../assets/work.jpg";

interface IndunstryCardProps{
    headingTitle : string,
    imageSrc : string,
    paragraphText : string,
    
    backgroundColor? : string,
    border?: string,
    borderRadius? : string,
    boxShadow? : string,
    width? : string,
    padding?: string,
    textAlign? : string,
    color? : string,
}

function IndunstryCard({
    headingTitle,
    imageSrc = work,
    paragraphText,
    backgroundColor= "#1D428A" ,
    borderRadius= "10px",
    border= "3px solid white",
    boxShadow=" 0 4px 10px rgba(0, 0, 0, 0.1)",
    padding= "20px",
    width= "280px", /* Default width for mobile */
    textAlign = "center",
    color="#0530ad",
}: IndunstryCardProps) {
  return (
    <>
    <div style={{backgroundColor, borderRadius,border, boxShadow,padding, width, textAlign: "center", color}}>
        <img 
            src={imageSrc} 
            alt="Media and Advertising"
            style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "15px",
            }}       
        />
        <Heading 
            typeHeading='h1' 
            label='Media and Advertising' 
            color='white' 
            fontSize='2.2rem' 
            fontWeight='bold'
            margin='0 0 2rem 0'
        />

        <Paragraph 
            paragraph='Manage HR and engage your workforce with a creative solution.'
            fontSize='1.1rem'
           
            color='white'
            margin='0 0 1.5rem 0'
        />

        <a href="#" style={{color:'white'}}>Learn More</a>
    </div>
    </>
  )
}

export default IndunstryCard