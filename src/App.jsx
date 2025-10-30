import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import ACTION_TYPES from './utils/actions'
import { useRef } from 'react'

function App() {

    const dispatch = useDispatch()
    const todos = useSelector(state => state.todos)

    const todoRef = useRef()

    const handleAddTodo = (e) => {
        e.preventDefault()
        dispatch({
            type: ACTION_TYPES.ADD_TODO,
            payload: todoRef.current.value
        })
    }

    const changeStatus = (id) => {
        dispatch({
            type: ACTION_TYPES.CHANGE_STATUS,
            payload: id
        })
    }

    const deleteTodo = (id) => {
        dispatch({
            type: ACTION_TYPES.DELETE_TODO,
            payload: id
        })
    }

    return (
        <div className='min-h-screen flex flex-col justify-center items-center text-xl gap-2'>
            <form action="" className='flex flex-col gap-3 p-3 border rounded-xl w-xs'>
                <input type="text" placeholder='new todo' ref={todoRef} className='p-1 border rounded' />
                <button onClick={handleAddTodo} className='p-2 bg-gray-800 text-white rounded-md'>Add Todo</button>
            </form>
            {
                todos.map(t => (
                    <div className={`flex flex-col gap-1 p-2 ${t.isDone ? 'bg-green-200' : 'bg-red-200'} rounded w-xs`} key={t.id}>
                        <p>{t.title}</p>
                        <p>{t.date.toLocaleString()}</p>
                        <div className='flex gap-4'>
                            <button
                                onClick={() => changeStatus(t.id)}
                                className={`${t.isDone ? 'bg-green-600' : 'bg-red-600'} text-white w-fit p-1 rounded`}
                            >
                                {t.isDone ? 'completed' : 'pending'}
                            </button>
                            <button
                                onClick={() => deleteTodo(t.id)}
                                className='w-fit p-1 bg-red-900 text-2xl rounded'
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default App
