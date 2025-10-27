const userProfiles = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 28 },
]

const userContacts = [
  { id: 1, email: 'alice@example.com', phone: '123-456' },
  { id: 2, email: 'bob@example.com', phone: '555-789' },
  { id: 4, email: 'diana@example.com', phone: '888-999' },
]

const userLocations = [
  { id: 2, city: 'Tokyo' },
  { id: 3, city: 'Osaka' },
  { id: 4, city: 'Nagoya' },
]

/**
 * ユーザー情報をidを基準にしてマージ
 * @param {Array} userProfiles
 * @param {Array} userContacts
 * @param {Array} userLocations
 * @returns {Array}
*/
const mergeUserData = (userProfiles, userContacts, userLocations) => {
  const profiles = userProfiles ?? []
  const contacts = userContacts ?? []
  const locations = userLocations ?? []

  /** 引数が全て不正であれば早期リターン */
  const earlyReturn = (
    profiles.length === 0 &&
    contacts.length === 0 &&
    locations.length === 0
  )
  if (earlyReturn) return []

  /** 引数のArrayからidを抽出 */
  const keys1 = profiles.map(item => item.id)
  const keys2 = contacts.map(item => item.id)
  const keys3 = locations.map(item => item.id)

  /** 抽出したidをユニークなリストにする */
  const idList = [...new Set([].concat(keys1.concat(keys2.concat(keys3))))].sort((a, b) => a - b)

  /** 戻り値の空配列を定義 */
  const tempList = []

  /** idListをループして、idが一致するデータを検索 */
  idList.forEach(item => {
    const profile = profiles.find(user => user.id === item) ?? {}
    const contact = contacts.find(user => user.id === item) ?? {}
    const location = locations.find(user => user.id === item) ?? {}

    /** 見つかったデータを一つの連想配列に統合 */
    const tempData = Object.assign({}, profile, contact, location)

    /** 戻り値の配列に統合したデータを追加する。*/
    tempList.push(tempData)
  })
  return tempList
}

const testMergeUserData = () => {
  const result = mergeUserData(userProfiles, userContacts, userLocations)
  const correct = [
    { id: 1, name: 'Alice', age: 25, email: 'alice@example.com', phone: '123-456' },
    { id: 2, name: 'Bob', age: 30, email: 'bob@example.com', phone: '555-789', city: 'Tokyo' },
    { id: 3, name: 'Charlie', age: 28, city: 'Osaka' },
    { id: 4, email: 'diana@example.com', phone: '888-999', city: 'Nagoya' }
  ]
  const a = JSON.stringify(result)
  const b = JSON.stringify(correct)
  console.log("result => ", (a === b))
}

testMergeUserData()
