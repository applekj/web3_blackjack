import { nocoDBServer } from '@/libs/nocodb'

const defaultPlayer = "defaultPlayer"

const suits = ['♠️', '♥️', '♦️', '♣️']
const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
const initialDeck = suits.map(suit => ranks.map(rank => ({ suit: suit, rank: rank }))).flat()

export type Card = {
    suit: string;
    rank: string;
}

type GameState = {
    dealerHand: Card[],
    playerHand: Card[],
    deck: Card[],
    message: string,
    score: number
}

const gameState: GameState = {
    dealerHand: [],
    playerHand: [],
    deck: initialDeck,
    message: "",
    score: 0
}

function getRandomCard(deck: Card[], numberOfCards: number): [Card[], Card[]] {
    const outedDeck = new Set<number>()
    while (outedDeck.size < numberOfCards) {
        const randomIndex = Math.floor(Math.random() * deck.length)
        outedDeck.add(randomIndex)
    }

    const randomCards: Card[] = []
    const restDeck: Card[] = []

    deck.forEach((item, index) => {
        if (outedDeck.has(index)) {
            randomCards.push(item)
        } else {
            restDeck.push(item)
        }
    })

    return [randomCards, restDeck]
}

const getBlackjackCard = (deck: Card[]) => {
    const outedDeck: Card[] = []
    const restDeck: Card[] = []
    deck.forEach((item, index) => {
        if (["J", "Q", "K"].includes(item.rank) && outedDeck.length == 0) {
            outedDeck.push(item)
        } else if (["A"].includes(item.rank) && outedDeck.length == 1) {
            outedDeck.push(item)
        } else {
            restDeck.push(item)
        }
    })
    return [outedDeck, restDeck]
}

export const GET = async () => {
    // 每次刷新页面或reset, init gameState
    gameState.deck = initialDeck
    gameState.dealerHand = []
    gameState.playerHand = []
    gameState.message = ""

    const [dealerHand, dealerAfterDeck] = getRandomCard(gameState.deck, 2)
    // const [playerHand, playerAfterDeck] = getBlackjackCard(dealerAfterDeck)
    const [playerHand, playerAfterDeck] = getRandomCard(dealerAfterDeck, 2)

    gameState.dealerHand = dealerHand
    gameState.playerHand = playerHand
    gameState.deck = playerAfterDeck

    const response = await nocoDBServer.getRecord(defaultPlayer).catch(error => {
        console.log(error)
    })
    console.log(`response is ${response}`)
    if (!response) {
        gameState.score = 0
    } else {
        gameState.score = response.score
    }

    const result = {
        dealerHand: gameState.dealerHand,
        playerHand: gameState.playerHand,
        score: gameState.score,
        message: gameState.message
    }
    if (calculateValue(result.playerHand) === 21) {
        await nocoDBServer.updateRecord(result.score + 100, defaultPlayer)
        return new Response(JSON.stringify({ ...result, message: 'You win! Black Jack!' }), { status: 200 })
    }

    return new Response(JSON.stringify({
        ...result,
        dealerHand: [gameState.dealerHand[0], { suit: "?", rank: "?" } as Card],
    }), {
        status: 200
    })

}

export const POST = async (request: Request) => {
    const { action } = await request.json()
    if (action === 'hit') {
        // 玩家获取一张牌
        const [playerHand, playerAfterDeck] = getRandomCard(gameState.deck, 1)

        gameState.playerHand = [...gameState.playerHand, ...playerHand]
        gameState.deck = playerAfterDeck

        const playerValue = calculateValue(gameState.playerHand)
        if (playerValue > 21) {
            gameState.message = 'You lose! busts!'
            gameState.score -= 100
        }
        if (playerValue === 21) {
            gameState.message = 'You win! Black Jack!'
            gameState.score += 100
        }
    }

    if (action === 'stand') {
        let dealerValue = calculateValue(gameState.dealerHand)
        let playerValue = calculateValue(gameState.playerHand)
        while (dealerValue < 17) {
            const [dealerHand, dealerAfterDeck] = getRandomCard(gameState.deck, 1)
            gameState.deck = dealerAfterDeck
            gameState.dealerHand.push(...dealerHand)
            dealerValue = calculateValue(gameState.dealerHand)
        }
        if (dealerValue > 21) {
            gameState.message = 'You win! Dealer busts!'
            gameState.score += 100
        } else if (dealerValue === 21) {
            gameState.message = 'You lose! Black Jack!'
            gameState.score -= 100
        } else {
            if (dealerValue > playerValue) {
                gameState.message = 'You lose!'
                gameState.score -= 100
            } else if (dealerValue < playerValue) {
                gameState.message = 'You win!'
                gameState.score += 100
            } else {
                gameState.message = 'Draw!'
            }
        }
    }

    if (gameState.message) {
        await nocoDBServer.updateRecord(gameState.score, defaultPlayer)
    }

    return new Response(JSON.stringify({
        dealerHand: gameState.dealerHand,
        playerHand: gameState.playerHand,
        message: gameState.message,
        score: gameState.score
    }), { status: 200 })
}

const calculateValue = (cardHand: Card[]): number => {
    let result = 0
    let acesCount = 0
    let p = 0
    while (p < cardHand.length) {
        const card = cardHand[p]
        p++
        if (card.rank === 'A') {
            result += 11
            acesCount++
            continue
        }
        if (['J', 'Q', 'K'].includes(card.rank)) {
            result += 10
            continue
        }

        result += parseInt(card.rank)
    }

    while (result > 21 && acesCount > 0) {
        result -= 10
        acesCount--
    }

    return result
}