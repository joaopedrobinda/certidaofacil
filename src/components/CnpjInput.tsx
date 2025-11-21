"use client";

import { Search } from "lucide-react";
import { useState } from "react";

interface CnpjInputProps {
    onSearch: (cnpj: string) => void;
    isLoading?: boolean;
}

export function CnpjInput({ onSearch, isLoading }: CnpjInputProps) {
    const [cnpj, setCnpj] = useState("");

    const formatCnpj = (value: string) => {
        return value
            .replace(/\D/g, "")
            .replace(/^(\d{2})(\d)/, "$1.$2")
            .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
            .replace(/\.(\d{3})(\d)/, ".$1/$2")
            .replace(/(\d{4})(\d)/, "$1-$2")
            .slice(0, 18);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCnpj(formatCnpj(e.target.value));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (cnpj.length === 18) {
            onSearch(cnpj);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                <div className="relative flex items-center bg-[#1e293b] rounded-xl border border-white/10 shadow-2xl">
                    <input
                        type="text"
                        value={cnpj}
                        onChange={handleChange}
                        placeholder="Digite o CNPJ da empresa (00.000.000/0000-00)"
                        className="w-full bg-transparent text-white px-6 py-4 text-lg placeholder:text-gray-500 focus:outline-none font-mono"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={cnpj.length < 18 || isLoading}
                        className="mr-2 p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Search className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}
