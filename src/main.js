class Person {
  #age
  constructor(age) {
    this.age = age
  }
  get age() {
    return this.#age
  }
  set age(newAge) {
    if (newAge < 0) {
      throw new Error("Возраст не может быть отрицательным")
    }
    this.#age = newAge
  }
}

try {
  const user = new Person(25)
  console.log(`Возраст пользователя: ${user.age}`)
  user.age = 30
  console.log(`Новый возраст: ${user.age}`)
} catch (error) {
  console.error(`Ошибка в Person: ${error.message}`)
}

class BankAccount {
  #balance
  constructor(initialBalance = 0) {
    if (initialBalance < 0) {
      throw new Error("Начальный баланс не может быть отрицательным")
    }
    this.#balance = initialBalance
  }
  get balance() {
    return this.#balance
  }
  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Сумма пополнения должна быть больше нуля")
    }
    this.#balance += amount
  }
  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Сумма снятия должна быть больше нуля")
    }
    if (amount > this.#balance) {
      throw new Error("Недостаточно средств")
    }
    this.#balance -= amount;
  }
}

try {
  console.log(``)
  const account = new BankAccount(100)
  console.log(`Стартовый баланс: ${account.balance}$`)
  account.deposit(50)
  console.log(`После пополнения: ${account.balance}$`)
  account.withdraw(70)
  console.log(`После снятия: ${account.balance}$`)
} catch (error) {
  console.error(`Ошибка в BankAccount: ${error.message}`)
}

class Password {
  #hash
  constructor(password) {
    this.#hash = this.#reverseString(password)
  }
  #reverseString(str) {
    return str.split("").reverse().join("")
  }
  checkPassword(input) {
    return this.#hash === this.#reverseString(input)
  }
}

try {
  console.log(``)
  const secure = new Password("yo58812")
  console.log(`Прямой доступ к хэшу закрыт: ${secure.hash}`)
  console.log(`Неверный пароль: ${secure.checkPassword("student")}`)
  console.log(`Верный пароль: ${secure.checkPassword("yo58812")}`)
} catch (error) {
  console.error(`Ошибка в Password: ${error.message}`)
}