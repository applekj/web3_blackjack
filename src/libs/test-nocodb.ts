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
    // console.log('test create record and query record')
    // const record = await nocoDBServer.createRecord(500, 'players')
    // console.log(`create record, the result is ${JSON.stringify(record)}`)
    console.log('query record...')
    const qureyRecord = await nocoDBServer.getRecord('0x2222a788D8936738E786B8d3343db0b5974F669a')
    console.log(`query record, the result is ${JSON.stringify(qureyRecord)}`)
}

// 在浏览器控制台中运行测试
testNocoDBOperations();
