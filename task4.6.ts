interface IUser {
    readonly id: number;       
    userName: string;
    surname: string;
    coins: number;
    age?: number;               

    addCoin(amount: number): void;
    removeCoin(amount: number): void;
    getCoins(): string;
}


interface IUser {
    anyParameter2?: string;     
}


interface IAdvancedUser extends IUser {
    status?: string; 
}


class AnyClass implements IAdvancedUser {

    readonly id: number = 1;
    userName: string = "Ivan";
    surname: string = "Ivanov";
    coins: number = 5;           
    age?: number = 25;
    status?: string = "active";
    anyParameter2?: string;     


    constructor() {}

    addCoin(amount: number): void {
        this.coins += amount;
    }

    removeCoin(amount: number): void {
        this.coins -= amount;
    }

    getCoins(): string {
        return `Количество монет ${this.coins}`;
    }
}