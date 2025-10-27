const purchases = [
  { userId: 2, price: 1200 },
  { userId: 1, price: 500 },
  { userId: 2, price: 800 },
  { userId: 3, price: 1500 },
  { userId: 1, price: 700 }
];

/**
 * ユーザーごとの合計金額を計算する
 * @param {Array} list
 * @returns {Array}
*/
const priceCalc = (list) => {
  /** 引数を受け取る。デフォルト値は空配列。*/
  const data = list ?? []

  /** 引数が空配列なら早期リターン */
  if(data.length === 0) {
    return []
  }

  /** ユーザーIDをキーにして、金額を配列に格納する。*/
  const mapedByUserId = new Map()
  data.forEach(item => {
    /** ユーザーIDが存在しない場合、空配列を設定する。*/
    if(mapedByUserId.has(item.userId) === false) {
      mapedByUserId.set(item.userId, [])
    }
    /** 金額を配列に追加する。*/
    mapedByUserId.get(item.userId).push(item.price)
  })

  /** 戻り値の空配列を定義 */
  const tempList = []
  mapedByUserId.forEach((value, key) => {
    /** 金額を合計する。*/
    const sum = value.reduce((acc, cur) => acc + cur, 0)
    /** 合計金額を配列に追加する。*/
    tempList.push({
      userId: key,
      total: sum
    })
  })
  /** ユーザーIDでソートする。*/
  tempList.sort((a, b) => a.userId - b.userId)
  return tempList
}

/**
 * ユーザーごとの合計金額を計算するテスト
*/
const testPriceCalc = () => {
  const correct = [
    { userId: 1, total: 1200 },
    { userId: 2, total: 2000 },
    { userId: 3, total: 1500 }
  ]
  const result = priceCalc(purchases)

  const a = JSON.stringify(correct)
  const b = JSON.stringify(result)
  console.log(a, b)
  console.log("result => ", a === b)
}
testPriceCalc()