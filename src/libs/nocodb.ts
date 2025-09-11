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
    private _Id?: number

    constructor() {
        this.baseUrl = process.env.NOCODB_BASE_URL || ''
        this.apiToken = process.env.NOCODB_TOKEN || ''
        this.tableName = process.env.NOCODB_TABLE_NAME || ''
        this._Id = undefined
    }

    get Id(): number | undefined {
        return this._Id
    }

    set Id(value: number) {
        this._Id = value
    }

    private getUrl = () => `${this.baseUrl}/api/v2/tables/${this.tableName}/records`

    private getHeader = () => ({
        'Content-Type': 'application/json',
        'xc-token': this.apiToken
    })

    // create player's record 
    createRecord = async (score: number, address: string): Promise<BlackJackRecord> => {
        const response: Response = await fetch(this.getUrl(), {
            method: 'POST',
            headers: this.getHeader(),
            body: JSON.stringify({
                score: score,
                player: address
            })
        }).catch(error => {
            console.error('create record failed, failed message: ', error)
            throw error
        })
        if (!response.ok) {
            throw new Error(`http error! status：${response.status}`)
        }
        const result = await response.json()
        this.Id = result.Id
        return result
    }

    // delete player's record
    deleteRecord = async (): Promise<boolean> => {
        const response: Response = await fetch(this.getUrl(), {
            method: 'DELETE',
            headers: this.getHeader(),
            body: JSON.stringify({ Id: this.Id })
        }).catch(error => {
            console.error('delete record failed, failed message: ', error)
            throw Response
        })

        if (!response.ok) {
            throw new Error(`http error! status：${response.status}`)
        }

        return true
    }

    // update the record of player
    updateRecord = async (score: number, address: string): Promise<boolean> => {
        const response: Response = await fetch(this.getUrl(), {
            method: 'PATCH',
            headers: this.getHeader(),
            body: JSON.stringify({ Id: this.Id, score, player: address })
        }).catch(error => {
            console.error('update record failed, failed message: ', error)
            throw Response
        })
        if (!response.ok) {
            throw new Error(`http error! status: ${response.status}`)
        }
        return true
    }

    // get the record of player
    getRecord = async (address: string): Promise<BlackJackRecord> => {
        const response: Response = await fetch(`${this.getUrl()}?where=(player,eq,${address})`, {
            method: 'GET',
            headers: this.getHeader(),
        }).catch(error => {
            console.error('query record failed, failed message: ', error)
            throw Response
        })
        if (!response.ok) {
            throw new Error(`http error! status: ${response.status}`)
        }
        const responseJson = await response.json()
        const result = responseJson.list[0]
        if (result) {
            this.Id = result.Id
            return result
        }
        return { score: 0, player: 'null' }
    }

}

export const nocoDBServer = new NocoDBServer() 
