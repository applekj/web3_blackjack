// NocoDB 测试示例
import { nocoDBServer } from './nocodb';

// 测试函数
export async function testNocoDBOperations() {
    // console.log('开始测试 NocoDB 操作...');

    try {
        // // 1. 创建新记录
        // console.log('1. 创建新记录...');
        // const newRecord = await nocoDBServer.createRecord(100, 'players');
        // console.log('创建成功:', newRecord);

        // // 4. 更新分数
        // if (newRecord.Id) {
        //     console.log('4. 更新分数...');
        //     const updatedRecord = await nocoDBServer.updateRecord(200, 'players');
        //     console.log('更新成功:', updatedRecord);
        // }

        const suits = ['♠️', '♥️', '♦️', '♣️']
        const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
        const initialDeck = suits.map(suit => ranks.map(rank => ({ suit: suit, rank: rank }))).flat()
        console.log(initialDeck)

    } catch (error) {
        console.error('测试失败:', error);
    }
}

// 在浏览器控制台中运行测试
testNocoDBOperations();
