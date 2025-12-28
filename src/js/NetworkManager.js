class NetworkManager {
    constructor() {
        this._state = {
            isOnline: navigator.onLine
        };
        this.listeners = [];
    }
    
    init() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        window.addEventListener('online', () => {
            this._state.isOnline = true;
            this.notifyListeners();
        });
        
        window.addEventListener('offline', () => {
            this._state.isOnline = false;
            this.notifyListeners();
        });
    }
    
    get isOnline() {  
        return this._state.isOnline;
    }
    
    addListener(callback) {
        this.listeners.push(callback);
        callback(this._state.isOnline);
    }
    
    removeListener(callback) {
        this.listeners = this.listeners.filter(listener => listener !== callback);
    }
    
    notifyListeners() {
        this.listeners.forEach(listener => {
            listener(this._state.isOnline);
        });
    }
}

export { NetworkManager };