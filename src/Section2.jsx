import temp from "./assets/Temperature Icon.png";
import heavy from "./assets/Weather Icon7.png";
import drizzle from "./assets/Drizzle.png";
import wind from "./assets/Weather Icon6.png";
import cloudy from "./assets/weather icon 2.png";
import thuder from "./assets/9.png";
import sky from "./assets/Weather Icon5.png";
import down from "./assets/Units Dropdown Icon.png";
import clear from "./assets/Weather Icon4.png";
export default function Section2(){
return (
    <div className='flex flex-col items-center justify-start bg-[rgba(2,1,44,1)] p-10 gap-20 '>
        <div className='container flex justify-center items-center gap-10'>
          <div className=" flex flex-col justify-center items-center gap-5">
            
              <div className=" flex justify-center gap-60 items-center rounded-2xl bg-contain bg-center bg-no-repeat W-[800PX] h-[286px] p-5"
             style={{backgroundImage:"url('/src/assets/Noise.png')"}}>
         <div>
            <h2 className="text-[rgba(255,255,255,1)] font-weather font-bold text-[28px]">Berlin, Germany</h2>
            <p className="text-[rgba(255,255,255,1)] font-weather font-medium text-lg">Tuesday, Aug 5, 2025</p>
         </div>
         <div className="flex justify-center items-center gap-8">
          <img src={temp}/>
            <h2 className="text-[rgba(255,255,255,1)] font-weather italic text-8xl font-semibold">20°</h2>
         </div>
        </div>
        
            <div/>
      
          <div className=" flex flex-col justify-center items-center gap-5">

<div className="w-[800px] grid grid-cols-4 gap-4 ">
            <div className="bg-[rgba(38,37,64,1)] h-[118px] rounded-2xl p-5 flex flex-col gap-3">
              <p className="text-[rgba(212,211,217,1)] font-weather font-medium text-[18px] ">Feels Like</p>
              <p className="text-[rgba(212,211,217,1)] font-weather font-light text-[32px] ">18°</p>
              </div>
            <div className="bg-[rgba(38,37,64,1)] h-[118px] rounded-2xl p-5 flex flex-col gap-3">
              <p className="text-[rgba(212,211,217,1)] font-weather font-medium text-[18px]">Humidity</p>
              <p className="text-[rgba(212,211,217,1)] font-weather font-light text-[32px]">46%</p>
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[118px] rounded-2xl p-5 flex flex-col gap-3">
              <p className="text-[rgba(212,211,217,1)] font-weather font-medium text-[18px]">Wind</p>
              <p className="text-[rgba(212,211,217,1)] font-weather font-light text-[32px]">14 km/h</p>
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[118px] rounded-2xl p-5 flex flex-col gap-3">
              <p className="text-[rgba(212,211,217,1)] font-weather font-medium text-[18px]">Precipitation</p>            
              <p className="text-[rgba(212,211,217,1)] font-weather font-light text-[32px]">0 mm</p>            
            </div>
          </div>
         

          </div>
          <div className=" flex flex-col gap-8">

          <p className="text-start font-weather font-semibold text-[20px] text-[rgba(255,255,255,1)] ">Daily forecast</p>
      
          <div className="w-[800px] grid grid-cols-7 gap-4 ">
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Tue</p>
              <img src={heavy}/>
             <div className="flex items-center gap-3" >
              <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)] ">20°</span>
              <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">14°</span>
             </div>
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Wed</p>
              <img src={drizzle}/>
              <div className="flex items-center gap-3">
                <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">21°</span>
                <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">21°</span>
              </div>
              
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Thu</p>
              <img src={temp} className="w-[60px]"/>
              <div className="flex items-center gap-3">
                <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">24°</span>
                <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">14°</span>
              </div>
              
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center ">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Fri</p>
              <img src={cloudy} className="w-[60px]"/>
               <div className="flex items-center gap-3">
                <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">25°</span>
                <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">13°</span>
              </div>
              
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Sat</p>
              <img src={thuder}/>
               <div className="flex items-center gap-3">
                <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">21°</span>
                <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">15°</span>
              </div>
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Sun</p>
              <img src={sky} className="w-[60px]"/>
               <div className="flex items-center gap-3">
                <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">25°</span>
                <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">16°</span>
              </div>
            </div>
            <div className="bg-[rgba(38,37,64,1)] h-[165px] rounded-2xl flex flex-col justify-center items-center">
              <p className="font-weather font-medium text-[18px] text-[rgba(255,255,255,1)] p-3">Mon</p>
              <img src={ wind} className="w-[60px]"/>
              <div className="flex items-center gap-3">
                <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">24°</span>
                <span className="font-weather font-medium text-[16px] text-[rgba(212,211,217,1)]">15°</span>
              </div>
              
            </div>
          </div>
 
           

          </div>

          </div>
         <div className="w-[384px] h-[693px] rounded-2xl bg-[rgba(38,37,64,1)] p-6 flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <p className="font-weather font-semibold text-[19px] text-[rgba(255,255,255,1)] ">Hourly forecast</p>
            <div className="w-[120px] h-[37] bg-[rgba(60,59,94,1)] rounded-md flex p-2 items-center justify-between">
              <p className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">Tuesday</p>
              <img src={down}/>
            </div>
          </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={clear}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">3 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">20°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={cloudy}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">4 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">20°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={temp} className="w-[40px]"/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">5 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">20°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={clear}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">6 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">19°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={sky}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">7 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">18°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={wind}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">8 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">18°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={sky}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">9 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">17°</span>
        </div>
        <div className="w-[336px]h-[60px] p-2  shadow-[rgba(60,59,94,1)] bg-[rgba(48,47,74,1)] rounded-md flex justify-between items-center">
           <div className="flex items-center gap-3">
            <img src={clear}/>
            <span className="font-weather font-medium text-[20px] text-[rgba(255,255,255,1)]">10 PM</span>
              </div>
            <span className="font-weather font-medium text-[16px] text-[rgba(255,255,255,1)]">17°</span>
        </div>


         </div>
          </div>
        </div>
  
  )
}
  