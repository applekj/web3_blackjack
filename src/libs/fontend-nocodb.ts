import { nocoDBServer, BlackJackRecord } from './nocodb';

class ScoreAPI {

    getScore = async (address: string): Promise<number> => {
        const result: BlackJackRecord = await nocoDBServer.getRecord(address)
        if (result.player === 'null') {
            await nocoDBServer.createRecord(0, address)
            return 0;
        }
        return result.score
    }

    updateScore = async (address: string, score: number): Promise<boolean> => {
        return await nocoDBServer.updateRecord(score, address)
    }
}

export const scoreApi = new ScoreAPI()