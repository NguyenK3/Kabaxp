interface PointProps {
    active: boolean
}

const Point = ({active}: PointProps) => {
    return (
        <div className={`rounded-full w-3 h-3 absolute top-0 left-[50%] translate-x-[-50%] ${
            active ? 'bg-cyan-500' : 'bg-gray-300 opacity-50'
        }`}>
        </div>
    )
}

export default Point