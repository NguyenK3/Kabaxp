"use client"

import type { Dispatch, SetStateAction } from "react"

interface PricingToggleProps {
    isYearly: boolean
    setIsYearly: Dispatch<SetStateAction<boolean>>
}

const PricingToggle = ({ isYearly, setIsYearly }: PricingToggleProps) =>{
    return (
        <div className="inline-flex items-center bg-white rounded-full p-1 shadow-sm border">
            <button
                onClick={() => setIsYearly(false)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    !isYearly ? "bg-gray-900 text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
            >
                Monthly
            </button>
            <button
                onClick={() => setIsYearly(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    isYearly ? "bg-gray-900 text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
            >
                Yearly
            </button>
            {isYearly && <span className="ml-2 text-sm text-green-600 font-medium">Save 20%</span>}
        </div>
    )
}

export default PricingToggle