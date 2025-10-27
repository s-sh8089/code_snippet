const orders = [
  { id: 1, userId: 1, item: 'A', quantity: 2, price: 1200, date: '2025-10-01' },
  { id: 2, userId: 2, item: 'B', quantity: 1, price: 800,  date: '2025-10-02' },
  { id: 3, userId: 1, item: 'C', quantity: 1, price: 600,  date: '2025-10-02' },
  { id: 4, userId: 2, item: 'A', quantity: 3, price: 1800, date: '2025-10-03' },
  { id: 5, userId: 1, item: 'A', quantity: 1, price: 600,  date: '2025-10-03' },
  { id: 6, userId: 3, item: 'D', quantity: 2, price: 2000, date: '2025-10-03' },
  { id: 7, userId: 2, item: 'C', quantity: 1, price: 500,  date: '2025-10-03' }
]

/**
 * ユーザーごとの購入履歴をまとめる
 * @param {Array} orders
 * @returns {Array}
 */
const aggregateUserOrders = (orders) => {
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
  const tempList = []
  mappedByUserId.forEach((values, key) => {
    /** 購入金額の合計を計算する。*/
    const tempTotalAmount = values.reduce((init, curr) => {
      return init + (curr.price * curr.quantity)
    }, 0)
    /** 購入商品の合計数量を計算する。*/
    const tempTotalQuantity = values.reduce((init, curr) => {
      return init + curr.quantity
    }, 0)
    /** 購入した商品のユニーク一覧を作成する。*/
    const tempItems = [...new Set(values.map(v => v.item))].sort((a,b) => a.localeCompare(b))
    /** 購入した日付のユニーク一覧を作成する。*/
    const tempDates = [...new Set(values.map(v => v.date))].sort((a,b) => {
      const dateA = new Date(a)
      const dateB = new Date(b)
      return (dateA.getTime() - dateB.getTime())
    })
    /** 戻り値の配列に追加する。*/
    const tempItem = {
      userId: key,
      totalAmount: tempTotalAmount,
      totalQuantity: tempTotalQuantity,
      items: tempItems,
      dates: tempDates
    }
    tempList.push(tempItem)
  })
  return tempList
}

/**
 * ユーザーごとの購入履歴をまとめるテスト
 */
const testAggregateUserOrders = () => {
  const result = aggregateUserOrders(orders)
  const correct = [
    {
      userId: 1,
      totalAmount: 3600,               // 購入金額の合計
      totalQuantity: 4,                // 購入商品の合計数量
      items: ['A', 'C'],               // 購入した商品のユニーク一覧（アルファベット順）
      dates: ['2025-10-01', '2025-10-02', '2025-10-03'] // 購入した日付（昇順）
    },
    {
      userId: 2,
      totalAmount: 6700,
      totalQuantity: 5,
      items: ['A', 'B', 'C'],
      dates: ['2025-10-02', '2025-10-03']
    },
    {
      userId: 3,
      totalAmount: 4000,
      totalQuantity: 2,
      items: ['D'],
      dates: ['2025-10-03']
    }
  ]
  /** 戻り値をJSON文字列に変換して比較する。*/
  const a = JSON.stringify(result)
  const b = JSON.stringify(correct)
  console.log("result => ", a === b)
}

testAggregateUserOrders()