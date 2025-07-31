import { HelpCircle } from "lucide-react"

interface FaqBadgeProps {
    text: string
}

const FaqBadge =({ text }: FaqBadgeProps) => {
    return (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-600/20 text-green-400 text-sm font-medium">
            <HelpCircle className="w-4 h-4" />
            <span>{text}</span>
        </div>
    )
}

export default FaqBadge