/** 想定入力データ */
const input = []

/** 正解データ */
const correct = []


/**
 * main関数
 * @param {Array} data
 * @returns {Array}
*/
const sampleMethod = (targetList) => {
  const list = targetList ?? []
  /** 引数が空配列なら空配列を返して処理を抜きたる */
  if (list.length === 0) {
    return []
  }

  // メイン処理


  return []
}

/** テスト関数 */
const test = (func, correct) => {
  const a = JSON.stringify(func)
  const b = JSON.stringify(correct)
  console.log("result => ", a === b)
}

/** テスト実行 */

test(sampleMethod(input), correct)