import Point from "@/components/clients/atoms/Point";


interface TimeLineItemProps {
    label: string
    active: boolean
}

const TimeLineItems = ({ label, active }: TimeLineItemProps) => {
    return (
        <div className="flex items-start gap-6 last:pb-0">
            <div className="flex-1 pt-0.5">
                <div className="flex items-center gap-3 mb-2">
                    <h3
                        className={`font-semibold transition-colors duration-300 ${
                            active ? "text-red-300 text-sm" : "text-gray-700 opacity-50 text-sm"
                        }`}
                    >
                        {label}
                    </h3>
                </div>
            </div>
            <div className="relative flex flex-col items-center">
                <div className="w-0.5 h-full bg-gradient-to-b from-gray-200 to-gray-100 relative min-h-[80px]">
                    <Point active={active} />
                </div>
            </div>
        </div>

    )
}

export default TimeLineItems