
export default function CornerMenu() {
    return (
        <>
            {/* Superior esquerdo */}
            <a
                href="#servicos"
                className="absolute top-6 left-6 text-sm md:text-base font-medium hover:underline"
            >
                Serviços
            </a>

            {/* Superior direito */}
            <a
                href="#sobre"
                className="absolute top-6 right-6 text-sm md:text-base font-medium hover:underline"
            >
                Sobre
            </a>

            {/* Inferior esquerdo */}
            <a
                href="#depoimentos"
                className="absolute bottom-6 left-6 text-sm md:text-base font-medium hover:underline"
            >
                Depoimentos
            </a>

            {/* Inferior direito */}
            <a
                href="#contato"
                className="absolute bottom-6 right-6 text-sm md:text-base font-medium hover:underline"
            >
                Contato
            </a>
        </>
    );
}
