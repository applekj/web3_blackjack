'use client'

export default function () {
    return (
        <div className="container mx-auto p-4">
            {/* //  顶部信息栏 */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center">
                    <span className="mr-2">TOTAL</span>
                    <span className="text-xl font-bold">13 000</span>
                    <img src="https://cdn-icons-png.flaticon.com/512/177/177377.png" alt="Chip" className="w-6 h-6 ml-1" />
                </div>
                <div className="flex items-center">
                    <img src="https://cdn-icons-png.flaticon.com/512/361/361769.png" alt="Gold Bar" className="w-6 h-6 mr-2" />
                    <img src="https://cdn-icons-png.flaticon.com/512/25/25694.png" alt="Wheel" className="w-6 h-6 mr-2" />
                    <button className="bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd"
                                d="M4 2a1 1 0 00-1 1v14a1 1 0 102 0V3a1 1 0 00-1-1zm6 0a1 1 0 00-1 1v14a1 1 0 102 0V3a1 1 0 00-1-1zm6 0a1 1 0 00-1 1v14a1 1 0 102 0V3a1 1 0 00-1-1z"
                                clip-rule="evenodd"></path>
                        </svg>
                    </button>
                </div>
            </div>

            {/* //  牌堆及文字区域 */}
            <div className="flex flex-col items-center mb-8">
                <img src="https://cdn-icons-png.flaticon.com/512/253/253927.png" alt="Card Deck" className="w-20 h-32 mb-4" />
                <p className="text-xl font-bold">BLACK JACK PAYS 3 TO 2</p>
                <p className="text-xl font-bold">INSURANCE PAYS 2 TO 1</p>
            </div>

            {/* 下注相关 */}
            <div className="flex flex-col items-center mb-4">
                <span className="mb-2">0</span>
                <button className="bg-white text-black px-6 py-3 rounded-lg mb-2">BET</button>
                <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded mb-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12zm-1-5h2v2H9v-2zm0-2h2v2H9V9z"
                            clip-rule="evenodd"></path>
                    </svg>
                </button>
            </div>
            {/* //  发牌等按钮 */}
            <div className="flex justify-center mb-4">
                <button className="bg-green-700 hover:bg-green-600 px-6 py-3 rounded-lg mr-4">DEAL</button>
                <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded">MAX BET</button>
            </div>

            {/* //  筹码栏 */}
            <div className="flex justify-center">
                <img src="https://cdn-icons-png.flaticon.com/512/206/206667.png" alt="Chip 100" className="w-10 h-10 mx-1" />
                <img src="https://cdn-icons-png.flaticon.com/512/206/206668.png" alt="Chip 500" className="w-10 h-10 mx-1" />
                <img src="https://cdn-icons-png.flaticon.com/512/206/206669.png" alt="Chip 1000" className="w-10 h-10 mx-1" />
                <img src="https://cdn-icons-png.flaticon.com/512/206/206670.png" alt="Chip 5000" className="w-10 h-10 mx-1" />
                <img src="https://cdn-icons-png.flaticon.com/512/206/206671.png" alt="Chip 10K" className="w-10 h-10 mx-1" />
            </div>
        </div>
    )
}