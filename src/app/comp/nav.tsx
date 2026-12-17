

export function Nav (){
    return(
        <>
            <div className="w-full h-15 flex justify-between px-5 font-semibold text-[20px]">
                <div className="flex flex-row items-center gap-3">
                    <img src="/img/automatic_car_wash.png" alt="" className="object-contain w-20 h-13"/>
                    <p>Car Track</p>
                </div>
                <div className="flex flex-row items-center justify-center gap-10">
                    <p>About</p>
                    <p>Sign In</p>
                    <div className="bg-[#18FF18] px-10 py-2 rounded-[30px] shadow-md/25 hover:cursor-pointer">Log In</div>
                </div>
            </div>
        </>
    );
};