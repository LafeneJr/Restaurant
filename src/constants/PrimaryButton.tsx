import { FaArrowRight } from "react-icons/fa";

type PrimaryButtonProps = {
  label: string;
};

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ label }) => {
    return (
        <>
        <div className="flex items-center group">
            <a href="#" className="bg-orange-700 py-2 text-white px-3">
                {label}
            </a>
            <FaArrowRight className="inline-block group-hover:!translate-x-2
            duration-200 p-2 text-base h-[40px] w-[40px] bg-orange-800 text-white" />
        </div>
        </>
    )
}