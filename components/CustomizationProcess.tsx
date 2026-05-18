'use client';
import {
    ClipboardList,
    FlaskConical,
    Settings,
    BadgeCheck,
    Truck,
} from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export default function CustomizationProcess() {
    const steps = [
        {
            number: 1,
            title: 'Submit Requirement',
            description: 'Share your product specifications',
            icon: <ClipboardList size={30} />,
        },
        {
            number: 2,
            title: 'Feasibility & Quote',
            description: 'We analyze & provide feasibility and quote',
            icon: <FlaskConical size={30} />,
        },
        {
            number: 3,
            title: 'Development & Testing',
            description: 'Product developed and rigorously tested',
            icon: <Settings size={30} />,
        },
        {
            number: 4,
            title: 'Approval & Production',
            description: 'Approval from you and bulk production',
            icon: <BadgeCheck size={30} />,
        },
        {
            number: 5,
            title: 'Delivery',
            description: 'On-time delivery to your location',
            icon: <Truck size={30} />,
        },
    ];

    return (
        <div className="w-full bg-slate-950 text-white">

            {/* OUTER CONTAINER */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:px-12 py-0">

                {/* COMMON BOX */}
                <div className="border border-[#1e293b] rounded-2xl bg-[#071224] px-6 py-6 md:px-20 md:py-4">

                    {/* TITLE */}
                    <h2 className="text-2xl md:text-xl font-bold text-center">
                        OUR CUSTOMIZATION PROCESS
                    </h2>

                    {/* DESKTOP VIEW */}
                    <div className="hidden md:flex items-start justify-center gap-5 mt-6">
                        {steps.map((step, index) => (
                            <div key={step.number} className="flex items-center">

                                {/* STEP CARD */}
                                <div className="flex flex-col items-center text-center w-[170px] flex-shrink-0">

                                    {/* ICON */}
                                    <div className="h-16 w-16 rounded-full border-2 border-blue-500 text-blue-400 mb-4 flex items-center justify-center">
                                        {step.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="font-semibold text-sm text-white whitespace-nowrap h-[20px] flex items-center">
                                        {step.title}
                                    </h3>

                                    {/* DESCRIPTION */}
                                    <p className="text-gray-400 text-sm leading-6 mt-2 h-[48px] flex items-start justify-center">
                                        {step.description}
                                    </p>
                                </div>

                                {/* ARROW */}
                                {index < steps.length - 1 && (
                                    <div className="flex items-center px-4">
                                        <div className="w-16 border-t-2 border-dashed border-blue-500"></div>

                                        <ArrowRight
                                            size={20}
                                            className="text-blue-500 -ml-1 flex-shrink-0"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* MOBILE VIEW */}
                    <div className="md:hidden mt-10 space-y-5">

                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="flex gap-4 border border-[#1e293b] rounded-xl p-4 bg-[#0b1527]"
                            >

                                {/* ICON */}
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-14 w-14 rounded-full border-2 border-blue-500 bg-blue-900/30 text-2xl">
                                        {step.icon}
                                    </div>
                                </div>

                                {/* CONTENT */}
                                <div>

                                    <h3 className="font-semibold text-base mb-1 text-white">
                                        {step.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm leading-6">
                                        {step.description}
                                    </p>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}
