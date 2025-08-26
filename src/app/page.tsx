'use client'
import { useEffect, useState } from "react"
import { Card } from "./api/route"

export default function Page() {
    const [message, setMessage] = useState<string>("")
    const [playerHand, setPlayerHand] = useState<Card[]>([])
    const [dealerHand, setDealerHand] = useState<Card[]>([])
    const [score, setScore] = useState<number>(0)
    const [isGameActive, setIsGameActive] = useState<boolean>(true)

    useEffect(() => {
        console.log('执行几次')
        initialGame()
    }, [])

    const initialGame = async () => {
        const response = await fetch('/api', {
            method: 'GET'
        })
        const result = await response.json()
        const { playerHand, dealerHand, score, message } = result
        setPlayerHand(playerHand)
        setDealerHand(dealerHand)
        setScore(score)
        if (message !== '') {
            setMessage(message)
            setIsGameActive(false)
        } else {
            setIsGameActive(true)
        }
    }

    const handleHit = async () => {
        if (!isGameActive) {
            console.log('请点击reset')
            return
        }
        const response = await fetch('/api', {
            method: 'POST',
            body: JSON.stringify({ action: 'hit' })
        })
        const { playerHand, message, score } = await response.json()
        if (message) {
            setIsGameActive(false)
        }
        setPlayerHand(playerHand)
        setMessage(message)
        setScore(score)
    }

    const handleStand = async () => {
        if (!isGameActive) {
            console.log('请点击reset')
            return
        }
        const response = await fetch('/api', {
            method: 'POST',
            body: JSON.stringify({ action: 'stand' })
        })

        const { dealerHand, message, score } = await response.json()
        setIsGameActive(false)
        setDealerHand(dealerHand)
        setMessage(message)
        setScore(score)
    }

    return (
        <div className='flex flex-col items-center bg-gray-400 h-screen'>
            <h1 className='my-4 text-4xl font-bold'>Welcome the black jack game!!</h1>
            <h1 className="my-4 text-4xl font-bold ">{score}</h1>
            <h1 className={`my-4 text-2xl font-bold`}>{message}</h1>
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
                <div
                    className={`rounded-lg w-20 flex justify-center cursor-pointer ${isGameActive ? 'bg-amber-300' : 'bg-gray-300'}`}
                    onClick={handleHit}
                >
                    hit
                </div>
                <div
                    className={`rounded-lg w-20 flex justify-center cursor-pointer ${isGameActive ? 'bg-amber-300' : 'bg-gray-300'}`}
                    onClick={handleStand}
                >
                    stand
                </div>
                <div
                    className={`rounded-lg w-20 flex justify-center cursor-pointer ${isGameActive ? 'bg-gray-300' : 'bg-amber-300'}`}
                    onClick={initialGame}
                >
                    reset
                </div>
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
