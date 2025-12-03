import { useState } from "react";

interface ModalProps {
    close: () => void,
    confirm: (text: string) => void
}


const Modal = ({close, confirm}: ModalProps) => {
    const [text, setText] = useState('');

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={close}
          ></div>

          <div className="relative bg-white rounded-lg shadow-lg max-w-md w-full p-6 z-10">
            <h2 className="text-xl font-bold mb-4">Add todo</h2>
            <input
              value={text}
              onChange={e => setText(e.currentTarget.value)}
              type="text"
              className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={close}
              >
                Annulla
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => confirm(text)}
              >
                Conferma
              </button>
            </div>
          </div>
        </div>

    )
}

interface AddTodoProps {
    addTodo: (text: string) => void;
}


export const AddTodo = ({addTodo}: AddTodoProps) => {
    const [show, setShow] = useState(false);

    const addHandler = (text: string) => {
        addTodo(text);
        setShow(false);
    }

    return (
        <>
            <button onClick={() => setShow(true)} className="px-3 py-1 ml-8 bg-blue-500 text-white rounded hover:bg-blue-600">
                Add
            </button>
            {show && <Modal close={() => setShow(false)} confirm={addHandler} />}
        </>
    )
}