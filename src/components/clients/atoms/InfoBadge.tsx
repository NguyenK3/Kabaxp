import { Info } from "lucide-react"

interface InfoBadgeProps {
    text: string
}

const InfoBadge = ({ text }: InfoBadgeProps)=> {
    return (
        <div className="flex items-center justify-center gap-2 mb-6">
            <Info className="w-5 h-5 text-gray-600" />
            <span className="text-gray-600">{text}</span>
        </div>
    )
}

export default InfoBadge