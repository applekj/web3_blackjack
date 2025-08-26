import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

export interface BlackJackRecord {
    Id?: number,
    score: number,
    player: string,
    CreatedAt?: string,
    UpdatedAt?: string
}

class NocoDBServer {
    private baseUrl: string
    private apiToken: string
    private tableName: string

    constructor() {
        this.baseUrl = process.env.NOCODB_BASE_URL || ''
        this.apiToken = process.env.NOCODB_API_TOKEN || ''
        this.tableName = process.env.NOCODB_TABLE_NAME || ''
    }

    private getUrl = () => `${this.baseUrl}/api/v2/tables/${this.tableName}/records`

    private getHeader = () => ({
        'Content-Type': 'application/json',
        'xc-token': this.apiToken
    })

    // create player's record 
    createRecord = async (score: number, address: string): Promise<BlackJackRecord> => {
        try {
            const response: Response = await fetch(this.getUrl(), {
                method: 'POST',
                headers: this.getHeader(),
                body: JSON.stringify({
                    score: score,
                    player: address
                })
            })
            if (!response.ok) {
                throw new Error(`http error! status：${response.status}`)
            }
            return await response.json()
        } catch (error) {
            console.error('创建记录失败：', error)
            throw error
        }
    }

    // delete player's record
    deleteRecord = async (address: string): Promise<boolean> => {
        try {
            const record = await this.getRecord(address)
            if (!record.Id) {
                console.error(`user:${address} is not exist`)
                return false
            }
            const response = await fetch(`${this.getUrl()}/${record.Id}`, {
                method: 'DELETE',
                headers: this.getHeader()
            })
            if (!response.ok) {
                throw new Error(`http error! status：${response.status}`)
            }
            return false
        } catch (error) {
            console.error('删除记录失败：', error)
            throw error
        }
    }

    // update the record of player
    updateRecord = async (score: number, address: string) => {
        try {
            const record = await this.getRecord(address)
            if (!record.Id) {
                return await this.createRecord(score, address)
            } else {
                const response = await fetch(this.getUrl(), {
                    method: 'PATCH',
                    headers: this.getHeader(),
                    body: JSON.stringify({ Id: record.Id, score: score, player: address })
                })
                if (!response.ok) {
                    throw new Error(`http error! status：${response.status}`)
                }
                return await response.json()
            }
        } catch (error) {
            console.error('更新记录失败：', error)
            throw error
        }
    }

    // get the record of player
    getRecord = async (address: string): Promise<BlackJackRecord> => {
        try {
            const response: Response = await fetch(`${this.getUrl()}?limit=100`, {
                method: 'GET',
                headers: this.getHeader()
            })
            if (!response.ok) {
                throw new Error(`http error! status：${response.status}`)
            }
            const data = await response.json()
            return data.list.filter((item: BlackJackRecord) => item.player === address)[0] || {}
        } catch (error) {
            console.error('获取记录失败：', error)
            throw error
        }
    }

}

export const nocoDBServer = new NocoDBServer() 
