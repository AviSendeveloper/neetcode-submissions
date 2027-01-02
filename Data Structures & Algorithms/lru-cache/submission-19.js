class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.curLen = 0;
        this.obj = {};
        this.lastNode = null;
        this.headNode = null;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (!this.obj[key]) {
            return -1;
        }

        const targetNode = this.obj[key];
        this.arrangeNode(targetNode);
        return targetNode.value;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if (this.curLen >= this.capacity && !this.obj[key]) {
            // remove least key from obj
            const headNodeKey = this.headNode.key;
            // remove head node and update head node as next node
            this.removeHeadNode();
            this.curLen -= 1;
            delete this.obj[headNodeKey];
        }

        if (this.obj[key]) {
            const targetNode = this.obj[key];
            this.arrangeNode(targetNode);
            this.lastNode.value = value;
            return null;
        }

        const node = new Node(key, value);

        if (this.curLen == 0) {
            this.headNode = node;
        } else if (this.curLen == 1) {
            this.headNode.next = node;
            node.prev = this.headNode;
        }
        this.addLastNode(node);
        
        this.obj[key] = node;
        this.curLen += 1;

        return null;
    }

    addLastNode(node) {
        if (!this.lastNode) {
            this.lastNode = node;
            return;
        }

        const lastNode = this.lastNode
        lastNode.next = node;
        node.prev = lastNode;
        node.next = null;
        this.lastNode = node;
        // console.log('last node', this.lastNode);
    }

    removeHeadNode() {
        const nextHeadNode = this.headNode.next;
        if (nextHeadNode) nextHeadNode.prev = null;
        this.headNode.next = null;
        this.headNode = nextHeadNode;
    }

    arrangeNode(node) {
        if (this.lastNode == node) return;
        
        const prevNode = node.prev;
        const nextNode = node.next;

        if (prevNode) prevNode.next = nextNode;
        if (nextNode) nextNode.prev = prevNode;

        if (!prevNode && nextNode) {
            this.headNode = nextNode;
            node.next = null;
        }

        this.addLastNode(node);
    }

    print(msg = null) {
        if (msg) {
            console.log(msg)
        }
        
        let currentNode = this.headNode;
        let nextNodeExist = true;
        const arr= [];

        while (nextNodeExist) {
            arr.push(currentNode.key);
            currentNode = currentNode.next;
            if (!currentNode) nextNodeExist = false;
        }

        return arr;
    }
}

class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
        this.prev = null;
    }

    addNext(node) {
        this.next = node;
        node.prev = this;
    }

    addPrev(node) {
        this.prev = node;
        node.next = this;
    }
}