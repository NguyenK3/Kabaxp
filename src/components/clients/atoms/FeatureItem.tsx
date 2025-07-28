import { Check } from "lucide-react"

interface FeatureItemProps {
    text: string
}

const FeatureItem = ({ text }: FeatureItemProps)=> {
    return (
        <li className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span className="text-gray-600">{text}</span>
        </li>
    )
}

export default FeatureItem