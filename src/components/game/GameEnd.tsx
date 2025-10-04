import { useState, useEffect } from "react";
import { GameButton } from "@/components/ui/game-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface GameEndProps {
  score: number;
  onRestart: () => void;
}

interface RankingEntry {
  name: string;
  score: number;
  date: string;
}

export const GameEnd = ({ score, onRestart }: GameEndProps) => {
  const [playerName, setPlayerName] = useState("");
  const [saved, setSaved] = useState(false);
  const [ranking, setRanking] = useState<RankingEntry[]>([]);

  const getMessage = () => {
    if (score >= 100) {
      return {
        title: "🎉 Parabéns! Você é um herói!",
        message: "Você ajudou a salvar o médico! Com a MdControl, a burocracia não atrapalha mais os atendimentos.",
        className: "text-medical-positive"
      };
    } else if (score >= 50) {
      return {
        title: "👍 Bom trabalho!",
        message: "Você fez um bom trabalho, mas ainda há espaço para melhoria. A MdControl pode ajudar você a ser ainda mais eficiente!",
        className: "text-primary"
      };
    } else {
      return {
        title: "💪 Continue tentando!",
        message: "Ops! Parece que a burocracia venceu desta vez. Mas lembre-se: a MdControl é a solução para reduzir glosas e papelada.",
        className: "text-medical-negative"
      };
    }
  };

  const saveScore = () => {
    if (!playerName.trim()) return;

    const newEntry: RankingEntry = {
      name: playerName.trim(),
      score,
      date: new Date().toLocaleDateString('pt-BR')
    };

    // Get existing ranking from localStorage
    const existingRanking = JSON.parse(localStorage.getItem('mdcontrol-ranking') || '[]');
    const updatedRanking = [...existingRanking, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // Keep only top 10

    localStorage.setItem('mdcontrol-ranking', JSON.stringify(updatedRanking));
    setRanking(updatedRanking);
    setSaved(true);
  };

  const loadRanking = () => {
    const existingRanking = JSON.parse(localStorage.getItem('mdcontrol-ranking') || '[]');
    setRanking(existingRanking);
  };

  useEffect(() => {
    loadRanking();
  }, []);

  const messageData = getMessage();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Score Card */}
        <Card className="shadow-medical">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-gradient-medical rounded-full flex items-center justify-center shadow-medical">
              <span className="text-3xl text-primary-foreground">🏆</span>
            </div>
            <CardTitle className="text-3xl font-bold">Jogo Finalizado!</CardTitle>
            <div className="text-center">
              <div className="text-6xl font-bold bg-gradient-medical bg-clip-text text-transparent">
                {score}
              </div>
              <p className="text-xl text-muted-foreground">pontos</p>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className={`text-center space-y-2 ${messageData.className}`}>
              <h3 className="text-xl font-semibold">{messageData.title}</h3>
              <p className="text-base max-w-2xl mx-auto">{messageData.message}</p>
            </div>

            {/* Save Score */}
            {!saved && (
              <div className="max-w-md mx-auto space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="playerName">Digite seu nome para salvar no ranking:</Label>
                  <Input
                    id="playerName"
                    type="text"
                    placeholder="Seu nome"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    maxLength={20}
                  />
                </div>
                <GameButton 
                  onClick={saveScore}
                  disabled={!playerName.trim()}
                  variant="positive"
                  className="w-full"
                >
                  💾 Salvar Pontuação
                </GameButton>
              </div>
            )}

            {saved && (
              <div className="text-center">
                <p className="text-medical-positive font-medium">✅ Pontuação salva com sucesso!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Ranking and Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Ranking */}
          <Card className="shadow-game">
            <CardHeader>
              <CardTitle className="text-xl">🏆 Ranking</CardTitle>
              <CardDescription>Top 10 melhores pontuações</CardDescription>
            </CardHeader>
            <CardContent>
              {ranking.length > 0 ? (
                <div className="space-y-2">
                  {ranking.map((entry, index) => (
                    <div 
                      key={index}
                      className={`flex justify-between items-center p-2 rounded ${
                        entry.name === playerName && entry.score === score && saved
                          ? 'bg-primary-glow' 
                          : 'bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm w-6">
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}º`}
                        </span>
                        <span className="text-sm font-medium">{entry.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{entry.score}pts</div>
                        <div className="text-xs text-muted-foreground">{entry.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">Nenhuma pontuação salva ainda</p>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card className="shadow-game">
            <CardHeader>
              <CardTitle className="text-xl">🎮 Próximos Passos</CardTitle>
              <CardDescription>O que deseja fazer?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <GameButton 
                onClick={onRestart}
                variant="medical"
                size="lg"
                className="w-full"
              >
                🔄 Jogar Novamente
              </GameButton>
              
              <div className="space-y-2">
                <h4 className="font-medium text-primary">Sobre a MdControl:</h4>
                <p className="text-sm text-muted-foreground">
                  A MdControl é a solução completa para gestão médica, reduzindo glosas, 
                  automatizando processos e permitindo que médicos foquem no que realmente importa: 
                  cuidar dos pacientes.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};