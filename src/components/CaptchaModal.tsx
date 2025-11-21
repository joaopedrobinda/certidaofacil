"use client";

import { X, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface CaptchaModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (solution: string) => void;
    isLoading: boolean;
    error?: string | null;
}

export function CaptchaModal({ isOpen, onClose, onSubmit, isLoading, error }: CaptchaModalProps) {
    const [solution, setSolution] = useState("");
    const [captchaImage, setCaptchaImage] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            fetchCaptcha();
        }
    }, [isOpen]);

    const fetchCaptcha = async () => {
        try {
            const res = await fetch("/api/captcha");
            const data = await res.json();
            setCaptchaImage(data.captchaImage);
        } catch (err) {
            console.error("Failed to load captcha", err);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(solution);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">Verificação de Segurança</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6">
                    <p className="text-gray-400 mb-6 text-sm">
                        Para continuar a consulta na Receita Federal, por favor resolva o desafio abaixo.
                    </p>

                    <div className="flex flex-col items-center gap-4 mb-6">
                        {captchaImage ? (
                            <div className="relative group">
                                {/* Using a standard img tag for external placeholder URL to avoid next/image config issues in this environment */}
                                <img
                                    src={captchaImage}
                                    alt="CAPTCHA"
                                    className="rounded-lg border border-white/20"
                                />
                                <button
                                    onClick={fetchCaptcha}
                                    className="absolute -right-8 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-white transition-colors"
                                    title="Recarregar imagem"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div className="w-[200px] h-[80px] bg-white/5 animate-pulse rounded-lg" />
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">
                                Digite os caracteres da imagem
                            </label>
                            <input
                                type="text"
                                value={solution}
                                onChange={(e) => setSolution(e.target.value)}
                                className="w-full bg-[#0f172a] border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono text-center uppercase text-lg tracking-widest"
                                placeholder="A7X9B"
                                autoFocus
                            />
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                                <AlertCircle className="w-4 h-4" />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading || !solution}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Confirmar e Consultar
                                    <CheckCircle2 className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
