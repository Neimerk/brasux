import Link from "next/link";
import { FiInfo, FiMail, FiMessageSquare, FiSettings } from "react-icons/fi";

const iconStyle =
    "text-2xl md:text-3xl text-gray-600 hover:text-black transition";

export default function CornerIcons() {
    return (
        <>
            {/* Serviços */}
            <Link href="/servicos" className="absolute top-73 md:left-179">
                <FiSettings className={iconStyle} />
            </Link>

            {/* Sobre */}
            <Link href="/sobre" className="absolute top-73 right-179">
                <FiInfo className={iconStyle} />
            </Link>

            {/* Depoimentos */}
            <Link href="/depoimentos" className="absolute bottom-73 left-179">
                <FiMessageSquare className={iconStyle} />
            </Link>

            {/* Contato */}
            <Link href="/contato" className="absolute bottom-73 right-179">
                <FiMail className={iconStyle} />
            </Link>
        </>
    );
}
