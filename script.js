class LinkedList {
    #size = 0;
	constructor() {
		this.head = null;
	}

	append(data) {
        const newNode = new Node(data);

		if (!this.head) {
			this.head = newNode;
		} else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.#size++;
	}

    prepend(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.#size++;
    }

    get size() {
        return this.#size;
    }

    get headNode() {
        return this.head?.data;
        
    }

    get tailNode() {
        if (!this.head) return null;

        let current = this.head;
        while (current.next) {
            current = current.next;
        }

        return current.data;
    }

    at(index) {
        if (index < 0 || index >= this.size) return null; // Safety check

        let current = this.head;
        let pointer = 0;

        while (current) {
            if (pointer === index) {
                return current.data;
            }
            current = current.next;
            pointer++;
        }

        return null;
    }

    pop() {
        if (!this.head) {
            return undefined;
        }

        const poppedData = this.head.data;
        this.head = this.head.next;
        this.#size--;
        return poppedData;
    }

    constains(value) {
        let current = this.head;

        while (current) {
            if (current.data === value) {
                return true;
            } else {
                current = current.next;
            }
        }
        return false;
    }

    findIndex(value) {
        let current = this.head;
        let index = 0;

        while (current) {
            if (current.data === value) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1
    }

    toString() {
        let current = this.head;
        let result = "";
        while (current) {
            result += "( " + current.data + " )" + " -> ";
            current = current.next;
        }
        return result + "null";
    }
}

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
   
}


const list = new LinkedList();

list.append('dog')
list.append('cat')
list.append('parrot')
list.append('hamster')
list.append('snake')
list.append('turtle')

console.log(list.toString());

list.prepend('tiger')
console.log(list.size);
console.log(list.toString())

console.log(list.headNode)
console.log(list.tailNode)
console.log(list.at(2));
console.log(list.pop());
console.log(list.toString());
console.log(list.constains('hamster'));
console.log(list.findIndex('snake'));