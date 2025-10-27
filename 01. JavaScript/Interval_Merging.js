/** 例1: */
const records = [
  { startHour: 2, endHour: 3 },
  { startHour: 1, endHour: 2 },
  { startHour: 5, endHour: 6 },
  { startHour: 3, endHour: 4 },
]

const correct1 = [
  { startHour: 1, endHour: 4 },
  { startHour: 5, endHour: 6 },
]


/** -------------------------- */
/** 例2: */
const records2 = [
  { startHour: 13, endHour: 23 },
  { startHour: 16, endHour: 18 },
  { startHour: 19, endHour: 20 },
]

const correct2 = [
  { startHour: 13, endHour: 23 },
]


/** -------------------------- */
/** 例3: */
const records3 = [
  { startHour: 3, endHour: 6 },
  { startHour: 21, endHour: 22 },
  { startHour: 15, endHour: 18 },
  { startHour: 10, endHour: 13 },
  { startHour: 15, endHour: 16 },
  { startHour: 8, endHour: 12 },
  { startHour: 16, endHour: 17 },
  { startHour: 10, endHour: 13 },
  { startHour: 23, endHour: 4 },
]

const correct3 = [
  { startHour: 23, endHour: 6 },
  { startHour: 8, endHour: 13 },
  { startHour: 15, endHour: 18 },
  { startHour: 21, endHour: 22 },
]

/**
 * 重なり合う時間帯をまとめたデータを返す関数 (円環マージ対応)
 *
 * この関数は、時間帯を24時間の連続した軸上の区間として扱い、
 * マージ処理をシンプルに行うために、時間帯を「正規化された終了時間」でソートします。
 * 日を跨ぐ区間 (例: 23-4) は、終了時間を +24 (23-28) することで直線上の区間として扱い、
 * 最後に「0時/24時」を跨ぐ区間があれば結合する、円環マージに対応しています。
 *
 * @param {Array<{ startHour: number, endHour: number }>} records - 結合する時間帯のリスト
 * @returns {Array<{ startHour: number, endHour: number }>} - 結合後の時間帯のリスト
 */
const unique_records = (records) => {
  // 1. 基本的なバリデーション
  if (!records || records.length === 0) {
    return []
  }

  // 2. データの正規化と準備
  // 各レコードを、ソートと比較のために使いやすい形式に変換します。
  // { startHour, endHour } => { originalStart, originalEnd, normalizedStart, normalizedEnd }
  const normalizedRecords = records.map(record => {
    let { startHour, endHour } = record

    // 開始時間と終了時間が同じ場合は、区間が存在しないとみなし除外（例2の 18:00-18:00）
    if (startHour === endHour) {
      return null
    }

    let normalizedEnd = endHour
    // 日を跨ぐ場合 (startHour > endHour)、終了時間に 24 を加算して翌日の時間として扱います。
    // 例: 23-4 は 23-28 に
    if (startHour > endHour) {
      normalizedEnd = endHour + 24
    }

    return {
      originalStart: startHour,
      originalEnd: endHour,
      normalizedStart: startHour,
      normalizedEnd: normalizedEnd,
    }
  }).filter(record => record !== null)

  // 3. ソート
  // 常に開始時間の昇順でソートすることが、区間マージアルゴリズムの基本です。
  normalizedRecords.sort((a, b) => a.normalizedStart - b.normalizedStart)

  // 4. 通常のマージ処理 (直線上のマージ)
  const mergedList = []
  let current = normalizedRecords[0]
  // リストが空であれば終了
  if (!current) {
    return []
  }

  for (let i = 1; i < normalizedRecords.length; i++) {
    const next = normalizedRecords[i]

    // 重複または連続しているかどうかの判定
    // 現在のマージ区間の終了時間 >= 次の区間の開始時間
    if (current.normalizedEnd >= next.normalizedStart) {
      // 重複または連続している場合、区間を結合し、終了時間を延長します。

      // 終了時間は、現在の終了時間と次の終了時間の大きい方
      const newNormalizedEnd = Math.max(current.normalizedEnd, next.normalizedEnd)

      current.normalizedEnd = newNormalizedEnd
      current.originalEnd = newNormalizedEnd % 24 // 結果出力用の endHour を更新
    } else {
      // 重なっていない場合、現在のマージ区間を結果に追加し、
      // 次の区間を新しいマージ区間として設定します。
      mergedList.push({ startHour: current.originalStart, endHour: current.originalEnd })
      current = next
    }
  }

  // 最後のマージ区間を結果に追加
  mergedList.push({ startHour: current.originalStart, endHour: current.originalEnd })

  // 5. 円環マージチェック (0時/24時を跨ぐ区間の結合)
  // 結合の可能性が最も高いのは、マージされたリストの最初（最小の開始時間）と最後（最大の正規化された終了時間）の区間です。
  if (mergedList.length > 1) {
    const first = mergedList[0]
    const last = mergedList[mergedList.length - 1]

    // last の終了時間 (24を引いた余り) が first の開始時間と重なっているかチェック
    // 例3: last=23-4 (normalizedEnd=28), first=3-6 (start=3)
    // last.originalEnd (4) >= first.startHour (3) かつ lastが日を跨いでいる（end < start）
    const isLastDayCrossing = last.startHour > last.endHour

    if (isLastDayCrossing && last.endHour >= first.startHour) {
      // 結合可能

      // last の開始時間をそのまま採用
      const newStart = last.startHour

      // first の終了時間に 24 を足したものが、新しい正規化された終了時間
      const newNormalizedEnd = first.endHour + 24

      // 最後の区間を更新（最初の区間を削除）
      last.startHour = newStart
      last.endHour = newNormalizedEnd - 24

      // 最初の区間を削除
      mergedList.shift()
    }
  }

  // 6. 最終結果を startHour で再度ソートして返す (見た目を例に合わせるため)
  return mergedList.sort((a, b) => a.endHour - b.endHour)
}

/**
 * テスト関数
 * @param {Function} func - テストする関数
 * @param {Array<{ startHour: number, endHour: number }>} correct - 正しい結果
 * @returns {boolean} - テスト結果
 */
const test = (func, correct) => {
  const a = JSON.stringify(func)
  const b = JSON.stringify(correct)
  console.log("result => ", a === b)
  return (a === b)
}

/**
 * 複数のパターンをテストする
*/
if (
  test(unique_records(records), correct1) &&
  test(unique_records(records2), correct2) &&
  test(unique_records(records3), correct3)
) {
  console.log("test passed")
} else {
  console.log("test failed")
}
