/**
 * バリデーションルールを定義
 * @param {string} data
 * @returns {boolean}
 */
const varidators = {
  name: (data) => {
    const rule = /.{1,50}/
    const result = rule.test(data)
    return result
  },
  email: (data) => {
    const rule = /^.+@.+\..+$/
    const result = rule.test(data)
    return result
  },
  age: (data) => {
    /** 引数を数字に変換する */
    const inputAge = Number(data)

    /** バリデーションのパターンを定義 */
    const invalidPattern = (
      Number.isNaN(inputAge) || /** 引数が数字ではない場合 */
      !Number.isFinite(inputAge) || /** 引数が有限数ではない場合 */
      !Number.isInteger(inputAge) || /** 引数が整数ではない場合 */
      inputAge < 0 /** 引数が0以下の場合 */
    )
    /** バリデーションのパターンに一致しない場合は早期リターン */
    if(invalidPattern) return false

    /** バリデーションのパターンに一致する場合は年齢が18以上かをチェックする。*/
    return inputAge >= 18
  },
  password: (data) => {
    const rule = /^(?=.*[a-zA-Z])(?=.*[0-9]).{8,}$/ /** 8文字以上で、英字と数字を両方含む （先読み）*/
    const result = rule.test(data)
    return result
  },
}

/**
 * バリデーションエラーメッセージを定義
 * @param {string} key
 * @returns {string}
 */
const validationErrors = {
  name: "Name must be between 1 and 50 characters.",
  email: "Invalid email format.",
  age: "Age must be an integer of 18 or older.",
  password: "Password must be at least 8 characters and include letters and numbers.",
}

/**
 * ユーザー情報を検証する
 * @param {Object} formData
 * @returns {Object}
 */
const validateUserForm = (formData) => {
  /** 引数を受け取る。デフォルト値は空オブジェクト。*/
  const data = formData ?? {}
  /** 引数が空オブジェクトなら早期リターン */
  if (Object.keys(data).length === 0) return {
    isValid: false,
    errors: ["argument is empty."]
  }

  /** 戻り値のオブジェクトを定義 */
  const validationResult = {
    isValid: true,  // 全て条件を満たす場合
    errors: []      // 1つでも不正な場合は false とし、該当メッセージを配列で返す。
  }

  /** データをループしてキーを取り出す */
  Object.keys(varidators).forEach(key => {
    /** キーが存在しない場合 */
    if(!data[key]){
      validationResult.isValid = false
      validationResult.errors.push("key is not found.")
    }
    /** キーに対応するバリデーション関数を実行 */
    const result = varidators[key](data[key])
    /** バリデーション結果が false の場合 */
    if(result === false) {
      /** バリデーション結果を false にする */
      validationResult.isValid = false
      /** エラーメッセージを配列に追加 */
      validationResult.errors.push(validationErrors[key])
    }
  })

  return validationResult
}

/**
 * ユーザー情報を検証するテスト
 */
const testValidateUserForm = () => {
  const result = validateUserForm({
    name: "Bob",
    email: "bob@example",
    age: 17,
    password: "abc"
  })

  const correct = {
    isValid: false,
    errors: ["Invalid email format.", "Age must be an integer of 18 or older.", "Password must be at least 8 characters and include letters and numbers."]
  }

  const a = JSON.stringify(result)
  const b = JSON.stringify(correct)
  console.log("result => ", a === b)
}

testValidateUserForm()