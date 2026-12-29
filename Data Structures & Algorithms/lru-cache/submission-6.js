class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.obj = {};
        this.recent = [];
    }

    update(key) {
        const length = Math.min(this.capacity, this.recent.length);

        if (this.recent[length - 1] == key) {
            return true;
        }

        for (let i=0; i<length; i++) {
            const currentKey = this.recent[i];
            if (currentKey == key) {
                for (let j=i; j<length; j++) {
                    if (j == length - 1) {
                        this.recent[j] = currentKey;
                    } else {
                        this.recent[j] = this.recent[j+1];
                    }
                }
                break;
            }
        }
    }

    find(key) {
        for (let i=0; i<this.recent.length; i++) {
            if (this.recent[i] == key) {
                return true;
            }
        }
        return false;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (!this.obj[key]) {
            return -1;
        }

        // update key order in array
        this.update(key);

        return this.obj[key];
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        // if key already exist then only update the value in object
        if (this.find(key)) {
            this.obj[key] = value;
            this.update(key);
            return null;
        }

        // delete key from obj if lenght is greater than capacity
        if (this.recent.length >= this.capacity) {
            const leastKey = this.recent[0];
            delete this.obj[leastKey];
            this.update(leastKey);
            this.recent.pop();
        }

        // add key
        this.obj[key] = value;
        this.recent.push(key);

        return null;
    }
}