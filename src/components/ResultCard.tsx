import { CheckCircle, Download, FileText } from "lucide-react";

interface CndResult {
    cnpj: string;
    status: string;
    emissionDate: string;
    validUntil: string;
    protocol: string;
}

interface ResultCardProps {
    result: CndResult;
}

export function ResultCard({ result }: ResultCardProps) {
    return (
        <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
            <div className="bg-[#1e293b] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                <div className="bg-green-500/10 border-b border-green-500/20 p-6 flex items-center gap-4">
                    <div className="bg-green-500/20 p-2 rounded-full">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Certidão Negativa Emitida com Sucesso</h3>
                        <p className="text-green-400 text-sm">Receita Federal do Brasil</p>
                    </div>
                </div>

                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div>
                            <label className="text-sm text-gray-500 block mb-1">CNPJ</label>
                            <p className="text-white font-mono text-lg">{result.cnpj}</p>
                        </div>
                        <div>
                            <label className="text-sm text-gray-500 block mb-1">Protocolo</label>
                            <p className="text-white font-mono">{result.protocol}</p>
                        </div>
                        <div>
                            <label className="text-sm text-gray-500 block mb-1">Data de Emissão</label>
                            <p className="text-white">{new Date(result.emissionDate).toLocaleDateString('pt-BR')}</p>
                        </div>
                        <div>
                            <label className="text-sm text-gray-500 block mb-1">Válida Até</label>
                            <p className="text-white">{new Date(result.validUntil).toLocaleDateString('pt-BR')}</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                            <Download className="w-5 h-5" />
                            Baixar PDF
                        </button>
                        <button className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                            <FileText className="w-5 h-5" />
                            Visualizar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
