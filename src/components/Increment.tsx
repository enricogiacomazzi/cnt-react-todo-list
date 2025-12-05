import { useDispatch } from "react-redux"
import { counterSlice, getCountRemoteThunk } from "../store/counter";




export const Increment = () => {
    const dispatch = useDispatch();

    return (
        <>
            <button onClick={() => dispatch(counterSlice.actions.increment())} className="px-3 py-1 ml-8 bg-blue-500 text-white rounded hover:bg-blue-600">
                <i className="fa fa-plus"></i>
            </button>
            <button onClick={() => dispatch(counterSlice.actions.decrement())} className="px-3 py-1 ml-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                <i className="fa fa-minus"></i>
            </button>
            <button onClick={() => dispatch(getCountRemoteThunk('ciao') as any)} className="px-3 py-1 ml-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                <i className="fa fa-trash"></i>
            </button>
        </>
    )
}