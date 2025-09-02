// NocoDB 测试示例
import { nocoDBServer } from './nocodb';

// 测试函数
const testNocoDBOperations = async () => {
    // // 1. create record and delete record
    // console.log('test create record and delete record')
    // const record = await nocoDBServer.createRecord(300, 'players')
    // console.log(`create record, the result is ${JSON.stringify(record)}`)
    // const deleteRecord = await nocoDBServer.deleteRecord()
    // console.log(`delete record, the result is ${deleteRecord}`)

    // // 2. create record and update record
    // console.log('test create record and update record')
    // const record = await nocoDBServer.createRecord(300, 'players')
    // console.log(`create record, the result is ${JSON.stringify(record)}`)
    // const updateRecord = await nocoDBServer.updateRecord(100, 'players')
    // console.log(`update record, the result is ${updateRecord}`)

    // 3. create record and query record
    console.log('test create record and query record')
    const record = await nocoDBServer.createRecord(500, 'players')
    console.log(`create record, the result is ${JSON.stringify(record)}`)
    const qureyRecord = await nocoDBServer.getRecord('players')
    console.log(`query record, the result is ${JSON.stringify(qureyRecord)}`)
}

// 在浏览器控制台中运行测试
testNocoDBOperations();
