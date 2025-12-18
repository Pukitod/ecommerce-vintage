import {createStore} from "vuex";
import item from "./item";
import auth from "./auth"

export const store = createStore ({
    modules: {
        item,  
        auth
    },
})

