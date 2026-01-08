import { IoSearch } from "react-icons/io5";

export default function Section() {
  return (
    <div className=' flex  justify-center bg-[rgba(2,1,44,1)]'>
         <div className="container flex flex-col justify-center items-center px-2 gap-14">
                <h2 className="font-weather font-bold text-[28px] md:text-[40px] lg:text-[52px] font text-[rgba(255,255,255,1)]">How’s the<br className="block md:hidden"/> sky <br className=" md:block lg:hidden "/> looking<br className="block md:hidden"/> today?</h2>
      <div className="w-full max-w-[420px] md:max-w-[90%] lg;max-w-[600px] flex flex-col md:flex-row items-center justify-center  gap-6">
         <div className="text-[rgba(212,211,217,1)] text-[25px] font-normal relative top-0.5 left-20"> 
            <IoSearch /> 
         </div>
         <input type="text" placeholder="            Search for a place..." name="search" className=" text-[20px] font-medium font-weather w-[526px] h-14 rounded-2xl bg-[rgba(38,37,64,1)] text-[rgba(255,255,255,1)] search-input"/>
         <button type="submit"className='button font-weather rounded-2xl w-[114px] h-14 bg-[rgba(70,88,217,1)] text-[rgba(255,255,255,1)]'>Search</button>
         
      </div>
      </div>
</div>


  )
}
