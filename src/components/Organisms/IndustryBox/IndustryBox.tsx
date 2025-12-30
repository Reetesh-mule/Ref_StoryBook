import mike from '../../../assets/micImg.jpg';
import computer from '../../../assets/laptop.jpg';
import education from '../../../assets/education.jpg';
import finance from '../../../assets/finanace.jpg';
import IndunstryCard from "../../Molecules/IndunstryCard/IndunstryCard";


const IndustryData = [
    {
        itemID : 1,
        headingTitle : "Media and Advertising",
        imageSrc :  mike,
        paragraphText :"Manage HR and engage your workforce with a creative solution.",
    },
    {
        itemID : 2,
        headingTitle : "Information Technology",
        imageSrc :  computer,
        paragraphText :"Cater to the need of an evolving workforce.",
    },
    {
        itemID : 3,
        headingTitle : "Education",
        imageSrc :  education,
        paragraphText :"Streamline cohesive working curriculum.",
    },
    {
        itemID : 4,
        headingTitle : "Finance",
        imageSrc :  finance,
        paragraphText :"Strategically analyze and account for your HR needs.",
    },
]

function IndustryBox() {
  return (
    <>
    <div style={{
        display: "flex", 
        flexWrap: "wrap",
        justifyContent: "space-around",
        padding: "20px",
        gap: "20px",
        marginTop: "30px"
        }}
    >
        {IndustryData.map((item)=>(
            <IndunstryCard 
                key={item.itemID} 
                headingTitle={item.headingTitle}
                imageSrc={item.imageSrc}
                paragraphText={item.paragraphText} 
            />
        ))}
    </div>
    </>
  )
}

export default IndustryBox