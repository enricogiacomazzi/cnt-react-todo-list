

interface ErrorMsgProps {
    message: string
}

export const ErrorMsg = ({message}: ErrorMsgProps) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="flex flex-col items-center gap-2">
                <span className="text-gray-700 font-extrabold">{message}</span>
            </div>
        </div>
    )
}