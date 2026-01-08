import logo from "./assets/Group 1.svg";
import icon from "./assets/Units Icon.png";
import down from "./assets/Units Dropdown Icon.png";

export default function Header(){
    return(
        <div className='flex flex-col items-center bg-[rgba(2,1,44,1)]'>
 <header className='container flex justify-between items-center px-1'>
    <div className='container p-3 flex items-center gap-2 '>
      <img src={logo}/>
      <h1 className='text-[rgba(255,255,255,1)] font-weather font-bold'>Weather Now</h1>
    </div>
    <div className= 'h-[43px] w-[119px]  rounded  bg-[rgba(38,37,64,1)] flex justify-center items-center gap-2'>
      <img src={icon}/>
      <p className='font-sanstext text-[rgba(255,255,255,1)] text-[14px] font-medium'>Units</p>
      <img src={down}/>
    </div>
    </header>

        </div> 
   
    )
}