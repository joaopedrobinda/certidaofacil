"use client";

import { CnpjInput } from "@/components/CnpjInput";
import { Navbar } from "@/components/Navbar";
import { CaptchaModal } from "@/components/CaptchaModal";
import { ResultCard } from "@/components/ResultCard";
import { useState } from "react";

interface CndResult {
    cnpj: string;
    status: string;
    emissionDate: string;
    validUntil: string;
    protocol: string;
}

export default function Dashboard() {
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCnpj, setCurrentCnpj] = useState("");
    const [result, setResult] = useState<CndResult | null>(null);
    const [modalError, setModalError] = useState<string | null>(null);

    const handleSearch = (cnpj: string) => {
        setCurrentCnpj(cnpj);
        setResult(null);
        setIsModalOpen(true);
    };

    const handleCaptchaSubmit = async (solution: string) => {
        setIsLoading(true);
        setModalError(null);

        try {
            const response = await fetch("/api/captcha", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cnpj: currentCnpj, captchaSolution: solution }),
            });

            const data = await response.json();

            if (response.ok) {
                setResult(data.data);
                setIsModalOpen(false);
            } else {
                setModalError(data.error || "Erro ao validar CAPTCHA");
            }
        } catch (error) {
            setModalError("Erro de conexão. Tente novamente.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a]">
            <Navbar />

            <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
                        Nova Consulta
                    </h1>
                    <p className="text-gray-400">
                        Insira o CNPJ abaixo para buscar certidões em todas as esferas.
                    </p>
                </div>

                <CnpjInput onSearch={handleSearch} isLoading={isLoading && !isModalOpen} />

                {result && (
                    <div className="mt-16">
                        <ResultCard result={result} />
                    </div>
                )}

                <CaptchaModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleCaptchaSubmit}
                    isLoading={isLoading}
                    error={modalError}
                />
            </main>
        </div>
    );
}
