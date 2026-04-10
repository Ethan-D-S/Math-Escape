// similar to resources class
class Events {
    callbacks = []; // array of what caller wants to happen when event takes place
    nextId = 0;     // unique id's for calls

    // emit events
    emit(eventName, value){
        // activate function for waiting events
        this.callbacks.forEach(stored => {
            // if the eventName passed in is an eventName in callbacks array,
            if (stored.eventName === eventName) {
                // fire the callback function, providing value passed into emit
                stored.callback(value)
            }
        })
    }

    // subscribe to something happening (add to callback list)
    on(eventName, caller, callback){
        this.nextId += 1;   // ensure unique Ids for each on call
        this.callbacks.push({
            id: this.nextId,
            eventName,
            caller,
            callback,
        });
        return this.nextId;
    }

    // remove subscription
    off(id) {
        this.callbacks = this.callbacks.filter((stored) => stored.id !== id);
    }

    unsubscribe(caller) {
        this.callbacks = this.callbacks.filter(
            // filter out any caller calls in callbacks
            (stored) => stored.caller !== caller,
        );
    }

}

// The whole game shares one instance of Events, this instance which will be exported out
export const events = new Events();