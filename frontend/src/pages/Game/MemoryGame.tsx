import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/ui/Layout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { api } from '../../services/api';
import { Star, RefreshCw, Trophy, ArrowLeft } from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';

// Card interface
interface CardItem {
    id: number;
    emoji: string;
    isFlipped: boolean;
    isMatched: boolean;
}

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🐼']; // 6 pairs

export const MemoryGame = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const patientId = searchParams.get('patientId');

    const [cards, setCards] = useState<CardItem[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [score, setScore] = useState(0);
    const [matches, setMatches] = useState(0);
    const [gameWon, setGameWon] = useState(false);
    const [startTime, setStartTime] = useState<Date | null>(null);

    // Initialize game
    useEffect(() => {
        startNewGame();
    }, []);

    const startNewGame = () => {
        const duplicatedEmojis = [...EMOJIS, ...EMOJIS];
        const shuffled = duplicatedEmojis
            .sort(() => Math.random() - 0.5)
            .map((emoji, index) => ({
                id: index,
                emoji,
                isFlipped: false,
                isMatched: false,
            }));

        setCards(shuffled);
        setFlippedCards([]);
        setScore(0);
        setMatches(0);
        setGameWon(false);
        setStartTime(new Date());
    };

    const handleCardClick = (id: number) => {
        if (flippedCards.length >= 2 || cards[id].isFlipped || cards[id].isMatched || gameWon) return;

        const newCards = [...cards];
        newCards[id].isFlipped = true;
        setCards(newCards);

        const newFlipped = [...flippedCards, id];
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
            const [firstId, secondId] = newFlipped;
            if (cards[firstId].emoji === cards[secondId].emoji) {
                setTimeout(() => {
                    const matchedCards = [...newCards];
                    matchedCards[firstId].isMatched = true;
                    matchedCards[secondId].isMatched = true;
                    setCards(matchedCards);
                    setFlippedCards([]);
                    setScore(s => s + 10);
                    setMatches(m => m + 1);

                    if (matches + 1 === EMOJIS.length) {
                        handleGameWin(score + 10);
                    }
                }, 500);
            } else {
                setTimeout(() => {
                    const resetCards = [...newCards];
                    resetCards[firstId].isFlipped = false;
                    resetCards[secondId].isFlipped = false;
                    setCards(resetCards);
                    setFlippedCards([]);
                }, 1000);
            }
        }
    };

    const handleGameWin = async (finalScore: number) => {
        setGameWon(true);
        const endTime = new Date();
        const durationSeconds = startTime ? Math.floor((endTime.getTime() - startTime.getTime()) / 1000) : 0;

        if (!patientId) {
            console.warn('No patientId provided, game progress will not be saved permanently.');
            return;
        }

        try {
            await api.post('/game-sessions', {
                patientId,
                gameId: 'memory-game-01',
                score: finalScore,
                durationSeconds,
                timestamp: new Date().toISOString()
            });
            console.log('Game session saved');
        } catch (error) {
            console.error('Failed to save game session', error);
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => navigate('/parent')} className="rounded-full">
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold text-primary mb-1">Jogo da Memória</h1>
                            <p className="text-text-muted">Encontre os pares iguais!</p>
                        </div>
                    </div>
                    <Card className="px-4 py-2 flex items-center gap-2 bg-accent/10 border-accent/20">
                        <Star className="text-accent fill-accent" size={20} />
                        <span className="font-bold text-xl text-primary">{score}</span>
                    </Card>
                </div>

                {/* Game Board */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                    {cards.map(card => (
                        <button
                            key={card.id}
                            onClick={() => handleCardClick(card.id)}
                            className={`
                                aspect-square rounded-2xl flex items-center justify-center text-4xl shadow-sm transition-all duration-300 transform
                                ${card.isFlipped || card.isMatched
                                    ? 'bg-white rotate-y-180 border-2 border-primary/20'
                                    : 'bg-primary text-white hover:bg-primary-light rotate-y-0'}
                                ${card.isMatched ? 'opacity-50 ring-2 ring-accent' : ''}
                            `}
                            disabled={card.isMatched}
                        >
                            {(card.isFlipped || card.isMatched) ? card.emoji : '?'}
                        </button>
                    ))}
                </div>

                {/* Win Modal / Overlay */}
                {gameWon && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
                        <Card className="w-full max-w-sm p-8 text-center space-y-6">
                            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                                <Trophy className="text-yellow-500 w-10 h-10" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-primary mb-2">Parabéns!</h2>
                                <p className="text-text-muted">Você completou o jogo com {score} pontos!</p>
                            </div>
                            <Button onClick={startNewGame} size="lg" className="w-full">
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Jogar Novamente
                            </Button>
                        </Card>
                    </div>
                )}
            </div>
        </Layout>
    );
};
