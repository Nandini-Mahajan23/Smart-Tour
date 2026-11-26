
const express=require("express");
const path=require("path");
const places=require("./data/destinations");
const app=express(), PORT=process.env.PORT||3000;
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.get("/api/health",(req,res)=>res.json({status:"ok",message:"SmartTour backend is running"}));
app.post("/api/trips/generate",(req,res)=>{
 const {destination,days,budget,interests=[],travelType="Friends"}=req.body||{};
 const city=String(destination||"").trim(), n=Number(days), b=Number(budget);
 if(!city)return res.status(400).json({error:"Enter a destination."});
 if(!Number.isInteger(n)||n<1||n>7)return res.status(400).json({error:"Choose 1 to 7 days."});
 if(!Number.isFinite(b)||b<500)return res.status(400).json({error:"Enter a valid budget of at least ₹500."});
 const data=places[city.toLowerCase()]||generic(city);
 const pool=[...data.places.filter(p=>interests.some(i=>p.category.toLowerCase()===String(i).toLowerCase())),...data.places.filter(p=>!interests.some(i=>p.category.toLowerCase()===String(i).toLowerCase()))];
 const themes=["Arrival & Local Exploration","Culture, Food & Experiences","Nature & Sightseeing","Adventure & Discovery","Markets & Local Life","Relaxation & Highlights","Departure & Final Visits"];
 const itinerary=Array.from({length:n},(_,i)=>({day:i+1,title:themes[i%themes.length],places:[pool[(i*2)%pool.length],pool[(i*2+1)%pool.length]],estimatedCost:900+i*250}));
 const factor=travelType==="Family"?1.15:travelType==="Solo"?.9:1, total=Math.round(b*factor);
 const split={accommodation:Math.round(total*.35),food:Math.round(total*.25),transport:Math.round(total*.2),activities:Math.round(total*.12)};
 split.miscellaneous=total-Object.values(split).reduce((a,x)=>a+x,0);
 res.json({success:true,destination:data.name,days:n,budget:b,travelType,source:places[city.toLowerCase()]?"curated-sample-data":"generic-sample-data",notice:places[city.toLowerCase()]?"Generated using curated sample destination data.":"Unknown city: showing generic sample suggestions, not verified local attractions.",itinerary,estimatedBudget:{total,perDay:Math.round(total/n),breakdown:split}});
});
function generic(city){return {name:city,places:[
{name:city+" City Centre",category:"Culture",description:"Explore the main streets and city atmosphere.",time:"1–2 hours"},
{name:city+" Heritage Area",category:"History",description:"Discover local history and architecture.",time:"1–2 hours"},
{name:city+" Nature Spot",category:"Nature",description:"Visit a nearby garden, lake or scenic outdoor area.",time:"1–2 hours"},
{name:city+" Local Food Street",category:"Food",description:"Explore regional food and local flavours.",time:"1–2 hours"},
{name:city+" Viewpoint",category:"Adventure",description:"Enjoy a relaxed outing and surrounding views.",time:"1–2 hours"},
{name:city+" Shopping Market",category:"Shopping",description:"Browse local shops and souvenirs.",time:"1–2 hours"}]};}
app.listen(PORT,()=>console.log(`SmartTour running at http://localhost:${PORT}`));
