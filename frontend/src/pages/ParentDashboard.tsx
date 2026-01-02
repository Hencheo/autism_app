import { useState, useEffect } from 'react';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Trophy, Clock, Star, Activity, Play, ChevronRight, User } from 'lucide-react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

interface Patient {
    id: string;
    name: string;
    dateOfBirth: string;
    diagnosisDetails: string | null;
}

interface ClinicalRecord {
    id: string;
    patientId: string;
    professionalId: string;
    title: string;
    content: string;
    date: string;
}

interface Stats {
    totalSessions: number;
    averageScore: number;
    totalPlayTime: number;
    weeklyStats?: number[];
}

export const ParentDashboard = () => {
    const navigate = useNavigate();
    const [children, setChildren] = useState<Patient[]>([]);
    const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
    const [stats, setStats] = useState<Stats | null>(null);
    const [records, setRecords] = useState<ClinicalRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingRecords, setLoadingRecords] = useState(false);

    useEffect(() => {
        const fetchChildren = async () => {
            try {
                const response = await api.get('/patients/by-parent');
                setChildren(response.data);
                if (response.data.length > 0) {
                    setSelectedChildId(response.data[0].id);
                }
            } catch (error) {
                console.error('Failed to fetch children:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchChildren();
    }, []);

    useEffect(() => {
        if (!selectedChildId) return;

        const fetchData = async () => {
            setLoadingRecords(true);
            try {
                const [statsRes, recordsRes] = await Promise.all([
                    api.get(`/patients/${selectedChildId}/stats`),
                    api.get('/clinical-records', { params: { patientId: selectedChildId } })
                ]);
                setStats(statsRes.data);
                setRecords(recordsRes.data);
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            } finally {
                setLoadingRecords(false);
            }
        };

        fetchData();
    }, [selectedChildId]);

    const statCards = [
        { label: 'Tempo Jogado', value: stats ? `${Math.floor(stats.totalPlayTime / 60)} min` : '0 min', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Sessões', value: stats ? `${stats.totalSessions} Completas` : '0 Completas', icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-50' },
        { label: 'Pontuação Média', value: stats ? `${Math.round(stats.averageScore)} pts` : '0 pts', icon: Star, color: 'text-purple-500', bg: 'bg-purple-50' },
    ];

    // Mock weekly stats if API doesn't provide them yet
    const weeklyData = stats?.weeklyStats || [40, 70, 35, 90, 60, 20, 80];

    if (loading) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-64 text-text-muted">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p>Carregando informações da família...</p>
                    </div>
                </div>
            </Layout>
        );
    }

    const selectedChild = children.find(c => c.id === selectedChildId);

    return (
        <Layout>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-primary mb-2">Olá, Família!</h1>
                        <p className="text-text-muted">Acompanhe o progresso e as atividades de hoje.</p>
                    </div>

                    {children.length > 1 && (
                        <div className="flex flex-wrap gap-2">
                            {children.map(child => (
                                <button
                                    key={child.id}
                                    onClick={() => setSelectedChildId(child.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedChildId === child.id ? 'bg-primary text-white' : 'bg-surface border border-slate-200 text-text-muted hover:border-primary/50'}`}
                                >
                                    {child.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {children.length === 0 ? (
                    <Card className="p-8 text-center space-y-4">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                            <User className="text-slate-400 h-8 w-8" />
                        </div>
                        <div>
                            <p className="text-lg font-medium text-primary">Nenhum filho cadastrado</p>
                            <p className="text-text-muted max-w-sm mx-auto">Não encontramos perfis de crianças vinculados a esta conta. Entre em contato com seu especialista para realizar o cadastro.</p>
                        </div>
                    </Card>
                ) : (
                    <>
                        {/* Play Banner */}
                        <div className="bg-accent/10 p-6 rounded-2xl border border-accent/20 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4 text-center md:text-left">
                                <div className="p-3 bg-white rounded-xl shadow-sm hidden md:block">
                                    <Play className="h-6 w-6 text-accent fill-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-primary">Pronto para praticar?</h3>
                                    <p className="text-sm text-text-muted">Inicie uma nova sessão de exercícios com {selectedChild?.name}.</p>
                                </div>
                            </div>
                            <Button
                                onClick={() => navigate(`/play?patientId=${selectedChildId}`)}
                                size="lg"
                                className="w-full md:w-auto shadow-lg shadow-accent/20"
                            >
                                Jogar Agora
                                <ChevronRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {statCards.map((stat, idx) => (
                                <Card key={idx} className="flex items-center p-4 border-l-4 border-l-accent/50 hover:border-l-accent transition-all">
                                    <div className={`p-3 rounded-xl ${stat.bg} mr-4`}>
                                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-muted">{stat.label}</p>
                                        <p className="text-xl font-bold text-primary">{stat.value}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <Card>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-lg text-primary flex items-center gap-2">
                                        <Activity className="h-5 w-5 text-accent" />
                                        Desempenho Semanal
                                    </h3>
                                </div>
                                <div className="h-64 flex items-end justify-between px-4 pb-2 border-b border-slate-100 relative">
                                    {loadingRecords && (
                                        <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10 rounded-lg">
                                            <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
                                        </div>
                                    )}
                                    {weeklyData.map((h, i) => (
                                        <div key={i} className="flex flex-col items-center gap-2 group">
                                            <div
                                                className="w-8 bg-primary/20 rounded-t-lg group-hover:bg-accent transition-all duration-500"
                                                style={{ height: `${h}%` }}
                                            ></div>
                                            <span className="text-xs text-text-muted">
                                                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'][i]}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            <Card className="bg-gradient-to-br from-surface to-slate-50 relative min-h-[300px]">
                                {loadingRecords && (
                                    <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10 rounded-lg">
                                        <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                )}
                                <h3 className="font-bold text-lg text-primary mb-4">Dica do Dia</h3>
                                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 text-amber-800 text-sm leading-relaxed mb-6">
                                    "Estabelecer uma rotina visual pode ajudar a reduzir a ansiedade. Tente usar cartões ilustrados para as atividades da manhã."
                                </div>

                                <h3 className="font-bold text-lg text-primary mb-4">Notas do Médico</h3>
                                <div className="space-y-3">
                                    {records.length > 0 ? (
                                        records.map((record) => (
                                            <div key={record.id} className="p-4 bg-white rounded-lg border border-slate-100 shadow-sm">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h4 className="font-semibold text-primary text-sm">{record.title}</h4>
                                                    <span className="text-[10px] text-text-muted bg-slate-100 px-2 py-0.5 rounded-full">
                                                        {new Date(record.date).toLocaleDateString('pt-BR')}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-text-muted line-clamp-3">
                                                    {record.content}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm text-sm text-text-muted italic">
                                            Nenhuma nota clínica recente encontrada para {selectedChild?.name}.
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </div>
                    </>
                )}
            </div>
        </Layout>
    );
};
