import Link from "next/link";

export default function TopmenuItem( { title , link } : { title : string, link : string }) {
    return (
        <Link href={link} className="w-[120px] text-center !mt-auto !mb-auto text-white text-lg">
            {title}
        </Link>
    )
}