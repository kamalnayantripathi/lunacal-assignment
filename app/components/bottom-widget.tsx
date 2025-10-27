export default function BottomWidget(){
    return(
        <>
            <div className="relative bg-[#373d44] w-full max-w-[541px] min-h-[240px] rounded-lg flex flex-col items-center shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
                <img 
                    className="absolute left-2 top-5 w-[17px] h-[17px]"
                    src="question-mark.png" 
                    alt="" 
                />
                <img 
                    className="absolute left-2 top-[50%] w-[18px] h-[24px]"
                    src="six-small-boxes.png" 
                    alt="" 
                />
                <header className="flex justify-between items-center mt-3 w-full max-w-[463px]">
                    <div 
                        className="bg-[#171717] text-white w-[110px] h-[45px] flex justify-center items-center rounded-lg">
                        Gallery
                    </div>
                    <div className="w-[45%] flex justify-between">
                        <div className="w-[100px] h-[35px] flex justify-center items-center rounded-[50px] bg-[#3f454c] shadow-[-0.5px_-0.5px_6.9px_0_rgba(255,255,255,0.25),_9px_10px_7.1px_rgba(0,0,0,0.4),_inset_0_0_48.91px_rgba(255,255,255,0.05),_inset_0_3.26px_3.26px_0_rgba(255,255,255,0.15)]">
                            <button className="text-[10px] font-bold">
                                + ADD IMAGE
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-[35px] h-[35px] rounded-[50%] relative bg-[#1f2123] hover:bg-[#1b1d1f] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
                                <img 
                                    className="max-w-[15px] h-[15px] absolute top-2.5 left-2.5" 
                                    src="left-arrow.png" 
                                    alt="" 
                                />
                            </div>
                            <div className="w-[35px] h-[35px] rounded-[50%] relative bg-[#1f2123] hover:bg-[#1b1d1f] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
                                <img 
                                    className="max-w-[15px] h-[15px] absolute top-2.5 left-2.5" 
                                    src="right-arrow.png" 
                                    alt="" 
                                />
                            </div>
                        </div>
                    </div>
                </header>
                <div className="flex gap-2 mt-8">
                    <img className="max-w-[140px]" src="card-img.png" alt="" />
                    <img className="max-w-[140px]" src="card-img.png" alt="" />
                    <img className="max-w-[140px]" src="card-img.png" alt="" />
                </div>
            </div>
        </>
    )
}