type ErrorMessageProps = {
    message?: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
    return (
        <span className="block text-xs text-red-400 leading-4">
            {message || '\u00A0'}
        </span>
    );
};
