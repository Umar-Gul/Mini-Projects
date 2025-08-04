class Human {
  constructor(name) {
    this.name = name;
  }
}

class Account extends Human {
  constructor(name, accountNumber, balance = 0) {
    super(name); 
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited ${amount} to ${this.name}'s account.`);
    } else {
      console.log("Deposit amount must be greater than 0.");
    }
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Insufficient balance.");
    } else if (amount <= 0) {
      console.log("Withdrawal amount must be positive.");
    } else {
      this.balance -= amount;
      console.log(`Withdrew $${amount} from ${this.name}'s account.`);
    }
  }

  getBalance() {
    console.log(`Balance for ${this.name}: ${this.balance}`);
    return this.balance;
  }

  getAccountInfo() {
    return {
      name: this.name,
      accountNumber: this.accountNumber,
      balance: this.balance
    };
  }
}

// 🏦 Branch class
class Branch {
  constructor(branchName) {
    this.branchName = branchName;
    this.accounts = [];
  }

  openAccount(name, accountNumber) {
    const account = new Account(name, accountNumber);
    this.accounts.push(account);
    console.log(`Account opened for ${name} at ${this.branchName} branch.`);
  }

  findAccount(accountNumber) {
    return this.accounts.find(acc => acc.accountNumber === accountNumber);
  }

  closeAccount(accountNumber) {
    const index = this.accounts.findIndex(acc => acc.accountNumber === accountNumber);
    if (index !== -1) {
      const removed = this.accounts.splice(index, 1);
      console.log(`Account ${accountNumber} closed.`);
      return removed[0];
    } else {
      console.log("Account not found.");
      return null;
    }
  }

  listAccounts() {
    console.log(`Accounts in ${this.branchName} branch:`);
    this.accounts.forEach(acc => {
      console.log(acc.getAccountInfo());
    });
  }
}

// 🏛️ Bank class
class Bank {
  constructor(bankName) {
    this.bankName = bankName;
    this.branches = [];
  }

  addBranch(branchName) {
    const branch = new Branch(branchName);
    this.branches.push(branch);
    console.log(`Branch '${branchName}' added to ${this.bankName}.`);
  }

  findBranch(branchName) {
    return this.branches.find(branch => branch.branchName === branchName);
  }

  listBranches() {
    console.log(`Branches of ${this.bankName}:`);
    this.branches.forEach(branch => console.log(branch.branchName));
  }
}

const myBank = new Bank("CodeBank");

myBank.addBranch("Karachi");
myBank.addBranch("Lahore");

// Find a branch and add accounts
const karachiBranch = myBank.findBranch("Karachi");
karachiBranch.openAccount("Umar Gul", 1001);
karachiBranch.openAccount("Ali Khan", 1002);

// Find and use account
const umarAccount = karachiBranch.findAccount(1001);
umarAccount.deposit(5000);
umarAccount.withdraw(1200);
umarAccount.getBalance();
console.log(umarAccount.getAccountInfo());

// List all accounts in branch
karachiBranch.listAccounts();

// List all branches
myBank.listBranches();
