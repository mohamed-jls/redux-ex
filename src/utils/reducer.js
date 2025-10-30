import ACTION_TYPES from "./actions";

const initState = {
    todos: [],
};

function reducer(state = initState, action) {
    switch (action.type) {
        case ACTION_TYPES.ADD_TODO:
            return {
                todos: [
                    ...state.todos,
                    {
                        title: action.payload,
                        date: new Date(),
                        id: state.todos.length == 0 ? 0 : state.todos[state.todos.length - 1].id + 1,
                        isDone: false
                    },
                ],
            };
        case ACTION_TYPES.DELETE_TODO:
            return {
                todos : state.todos.filter(t => t.id != action.payload)
            }
        case ACTION_TYPES.CHANGE_STATUS:
            return {
                todos: state.todos.map(t => t.id != action.payload ? t : {...t, isDone: !t.isDone})
            }
        default:
            return state
    }
}

export default reducer