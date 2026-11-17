// src/main.js
class Resource {
    /**
     * @param {(param: string) => void} callback
     */
    async(callback) {
        setTimeout(() => callback('success'), 2000);
    }
}

export class Consumer {
    /**
     * @returns {Promise<string>}
     */
    get() {
        return new Promise((resolve) => {
            if (!this._resource) {
                this._resource = new Resource();
            }

            this._resource.async((result) => resolve(result));
        });
    }
}
