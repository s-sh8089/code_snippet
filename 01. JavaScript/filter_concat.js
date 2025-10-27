const orders = [
  { id: 1, userId: 2, price: 1000, items: ['A', 'B'], status: 'delivered' },
  { id: 2, userId: 1, price: 2500, items: ['C'], status: 'pending' },
  { id: 3, userId: 2, price: 1200, items: ['B'], status: 'delivered' },
  { id: 4, userId: 3, price: 500, items: ['A', 'D'], status: 'canceled' },
  { id: 5, userId: 1, price: 800, items: ['B', 'C'], status: 'delivered' },
];

/**
 * 注文情報を集計する
 * @param {Array} orders
 * @returns {Array}
 */
const summarizeOrders = (orders) => {
  const statusList = [
    "delivered",
    "pending",
    "canceled"
  ]

  /** 引数を受け取る。デフォルト値は空配列。*/
  const data = orders ?? []
  /** 引数が空配列なら早期リターン */
  if (data.length === 0) return []

  /** ユーザーIDをキーにして、注文情報を配列に格納する。*/
  const mappedByUserId = new Map()
  data.forEach(item => {
    if(!mappedByUserId.has(item.userId)){
      mappedByUserId.set(item.userId, [])
    }
    mappedByUserId.get(item.userId).push({...item})
  })

  /** 戻り値の空配列を定義 */
  const tempOrders = []
  mappedByUserId.forEach((value, key) => {
    /** 配列をフィルタリングして、delivered、pending、canceledの配列を作成する。*/
    const delivered = value.filter(item => item.status === statusList[0])
    const pending = value.filter(item => item.status === statusList[1])
    const canceled = value.filter(item => item.status === statusList[2])

    /** フィルタリングしたそれぞれの合計金額を計算する。*/
    const deliveredTotal = delivered.reduce((init, current) => init + current.price, 0)
    const pendingTotal = pending.reduce((init, current) => init + current.price, 0)

    /** 合計金額を合算する。*/
    const tempTotalPrice = deliveredTotal + pendingTotal

    /** delivered件数 */
    const tempDeliveredCount = delivered.length
    /** pending件数 */
    const tempPendingCount = pending.length

    /** deliveredの商品をまとめて用配列に格納する。*/
    const deliveredItems = delivered.reduce((init, curr) => {
      return init.concat(curr.items)
    }, [])
    /** pendingの商品をまとめ用配列に格納する。*/
    const pendingItems = pending.reduce((init, curr) => {
      return init.concat(curr.items)
    }, [])
    /** canceledの商品をまとめ用配列に格納する。*/
    const canceledItems = canceled.reduce((init, curr) => {
      return init.concat(curr.items)
    } ,[])
    /** 商品リストの重複を削除して、ソートする。*/
    const uniqueItems = [...new Set(deliveredItems.concat(pendingItems.concat(canceledItems)))].sort((a, b) => a.localeCompare(b))

    /** 戻り値の配列に追加する。*/
    tempOrders.push({
      userId: key,
      totalPrice: tempTotalPrice,
      deliveredCount: tempDeliveredCount,
      pendingCount: tempPendingCount,
      items: uniqueItems
    })
  })
  /** ユーザーIDでソートする。*/
  tempOrders.sort((a, b) => a.userId - b.userId)
  /** 戻り値を返す。*/
  return tempOrders
}

/**
 * 注文情報を集計するテスト
 */
const testSummarizeOrders = () => {
  const result = summarizeOrders(orders)
  const correct = [
    {
      userId: 1,
      totalPrice: 3300,          // 合計金額（キャンセル除外）
      deliveredCount: 1,         // delivered件数
      pendingCount: 1,           // pending件数
      items: ['B', 'C']          // 購入した商品のユニーク一覧
    },
    {
      userId: 2,
      totalPrice: 2200,
      deliveredCount: 2,
      pendingCount: 0,
      items: ['A', 'B']
    },
    {
      userId: 3,
      totalPrice: 0,
      deliveredCount: 0,
      pendingCount: 0,
      items: ['A', 'D']
    }
  ]

  const a = JSON.stringify(result)
  const b = JSON.stringify(correct)
  console.log("result => ", a === b)
}

testSummarizeOrders()