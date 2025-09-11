'use client'
import { useEffect, useState } from "react"
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useSignMessage } from 'wagmi'
import { createPublicClient, createWalletClient, custom, parseAbi } from 'viem'
import { sepolia } from 'viem/chains'
import { Card } from "./api/route"

export default function Page() {
    const [message, setMessage] = useState<string>("")
    const [playerHand, setPlayerHand] = useState<Card[]>([])
    const [dealerHand, setDealerHand] = useState<Card[]>([])
    const [score, setScore] = useState<number>(0)
    const [showResetBtn, setShowResetBtn] = useState<boolean>(false)
    const [isSign, setIsSign] = useState<boolean>(false)
    const { address, isConnected } = useAccount()
    const { signMessageAsync } = useSignMessage()
    const [publicClient, setPublicClient] = useState<any>(null)
    const [walletClient, setWalletClient] = useState<any>(null)

    useEffect(() => {
        if (isSign) {
            console.log('初始化数据')
            initialGame()
        }
    }, [isSign])

    const handleSign = async () => {
        const message = `welcome to web3 game Black Jack at ${new Date().toLocaleString()}`
        const signature = await signMessageAsync({ message })
        const response = await fetch('/api', {
            method: 'POST',
            body: JSON.stringify({
                action: 'auth',
                address,
                message,
                signature
            })
        })
        if (response.status === 200) {
            const { jsonwebtoken } = await response.json()
            localStorage.setItem('jwt', jsonwebtoken)
            // await initialGame()
            setIsSign(true)
        } else {
            alert('Signature verification failed')
        }
    }

    const initialGame = async () => {
        const response = await fetch(`/api?address=${address}`, {
            method: 'GET'
        })
        const result = await response.json()
        const { playerHand, dealerHand, score, message } = result
        setPlayerHand(playerHand)
        setDealerHand(dealerHand)
        setScore(score)
        setShowResetBtn(false)
        if (message !== '') {
            setMessage(message)
        }
        if (typeof window !== "undefined" && typeof window.ethereum !== "undefined") {
            const publicClient = createPublicClient({
                chain: sepolia,
                transport: custom(window.ethereum)
            });
            const walletClient = createWalletClient({
                chain: sepolia,
                transport: custom(window.ethereum)
            });
            console.log("publicClient", publicClient);
            console.log("walletClient", walletClient);
            setPublicClient(publicClient);
            setWalletClient(walletClient);
        } else {
            console.error("No wallet found");
            alert("No wallet found");
        } if (typeof window !== "undefined" && typeof window.ethereum !== "undefined") {
            const publicClient = createPublicClient({
                chain: sepolia,
                transport: custom(window.ethereum)
            });
            const walletClient = createWalletClient({
                chain: sepolia,
                transport: custom(window.ethereum)
            });
            console.log("publicClient", publicClient);
            console.log("walletClient", walletClient);
            setPublicClient(publicClient);
            setWalletClient(walletClient);
        } else {
            console.error("No wallet found");
            alert("No wallet found");
        }
    }

    const handleHit = async () => {
        const response = await fetch('/api', {
            method: 'POST',
            headers: {
                bearer: `Bearer ${localStorage.getItem('jwt') || ''}`
            },
            body: JSON.stringify({ action: 'hit', address })
        })
        const { playerHand, message, score } = await response.json()
        if (message) {
            setShowResetBtn(true)
        }
        setPlayerHand(playerHand)
        setMessage(message)
        setScore(score)
    }

    const handleStand = async () => {
        const response = await fetch('/api', {
            method: 'POST',
            headers: {
                bearer: `Bearer ${localStorage.getItem('jwt') || ''}`
            },
            body: JSON.stringify({ action: 'stand', address })
        })

        const { dealerHand, message, score } = await response.json()
        // setIsGameActive(false)
        setShowResetBtn(true)
        setDealerHand(dealerHand)
        setMessage(message)
        setScore(score)
    }

    const handleSendTx = async () => {
        const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS
        const contractAbi = parseAbi([process.env.NEXT_PUBLIC_CONTRACT_ABI || ""])
        // 3. publicClient -> simulate -> sendTransaction (中文解释：模拟交易，发送交易)
        await publicClient?.simulateContract({
            address: contractAddress,
            abi: contractAbi,
            functionName: "sendRequest",
            args: [[address], address],
            account: address,
        });
        // 4. walletClient -> sendTransaction (中文解释：实际发送交易)
        const txHash = await walletClient?.writeContract({
            to: contractAddress,
            abi: contractAbi,
            functionName: "sendRequest",
            args: [[address], address],
            account: address,
        });
        console.log("txHash", txHash);
    }

    return (
        !isSign
            ? <SignComponent handleSign={handleSign} />
            : <div className='flex flex-col items-center justify-center gap-2 bg-gray-400 h-screen' >
                <ConnectButton />
                <h1 className='my-4 text-4xl font-bold'>Welcome the black jack game!!</h1>
                <h1 className="my-4 text-4xl font-bold ">{score}</h1>
                <h1 className={`my-4 text-2xl font-bold`}>{message}</h1>
                <button onClick={handleSendTx} className="border-black bg-amber-300 p-2 rounded-md">Get NFT</button>
                <div className='mt-4'>
                    Dealer's hand:
                    <div className='flex gap-2'>
                        {dealerHand.map(
                            (card, index) => <CardComponent key={index} suit={card.suit} rank={card.rank} />
                        )}
                    </div>
                </div>
                <div className='mt-4'>
                    Player's hand:
                    <div className='flex gap-2'>
                        {playerHand.map(
                            (card, index) => <CardComponent key={index} suit={card.suit} rank={card.rank} />
                        )}
                    </div>
                </div>
                <div className='flex gap-2 mt-4'>
                    {showResetBtn ?
                        <div
                            className={`rounded-lg w-20 flex justify-center cursor-pointer bg-amber-300`}
                            onClick={initialGame}
                        >
                            reset
                        </div> :
                        <>
                            <div
                                className={`rounded-lg w-20 flex justify-center cursor-pointer bg-amber-300`}
                                onClick={handleHit}
                            >
                                hit
                            </div>
                            <div
                                className={`rounded-lg w-20 flex justify-center cursor-pointer bg-amber-300`}
                                onClick={handleStand}
                            >
                                stand
                            </div>
                        </>
                    }
                </div>
            </div >
    )
}


const CardComponent = (props: { rank: string, suit: string }) => {
    const { rank, suit } = props
    return (
        <div className='h-42 w-28 border-black border-1 rounded-md flex flex-col justify-around bg-white'>
            <div className='self-start text-2xl pl-2'>{rank}</div>
            <div className='self-center text-2xl'>{suit}</div>
            <div className='self-end text-2xl pr-2'>{rank}</div>
        </div>
    )
}

const SignComponent = (props: { handleSign: Function }) => {
    const { handleSign } = props
    return (
        <div className="flex flex-col gap-2 items-center justify-center h-screen bg-gray-300">
            <ConnectButton />
            <h1 className="text-3xl bold">Welcome to web3 game BlackJack</h1>
            <h2 className="text-2xl bold">Please connect your wallet</h2>
            <button onClick={() => { handleSign() }} className="border-black bg-amber-300 p-2 rounded-md">sign with your wallet</button>
        </div>
    )
}
