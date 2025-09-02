This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-wagmi`](https://github.com/wevm/wagmi/tree/main/packages/create-wagmi).


```js
    const playerValue = args[0]
    // tableId
    const tableId = 'm0o87zf4hx0ru8b'
    const apiHost = 'https://app.nocodb.com'

    // player是列名，区分大小写
    const nocodbUrl = `${apiHost}/api/v2/tables/${tableId}/records?limit=1&where=(player,eq,${playerValue})`

    const response = await Functions.makeHttpRequest({
        url:nocodbUrl,
        headers:{
            'xc-token':secrets.token
        }
    })

    if (response.error) {
    throw Error("Cosmos DB API request failed: " + response.error);
    }

    if(response.data){
        const result = response.data.list[0]
        return Functions.encodeInt256(result.score)
    } else {
        return Functions.encodeString('No data found')
    }
```