import { GameButton } from "@/components/ui/game-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface GameStartProps {
  onStart: () => void;
}

export const GameStart = ({ onStart }: GameStartProps) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-medical">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-medical rounded-full flex items-center justify-center shadow-medical">
            <span className="text-3xl text-primary-foreground">🩺</span>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-medical bg-clip-text text-transparent">
            Salve o Médico
          </CardTitle>
          <CardDescription className="text-lg">
            Ajude a combater a burocracia e salvar vidas!
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center">Como Jogar:</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-medium text-medical-negative">❌ Destrua os Vilões:</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-negative rounded-full"></div>
                    <span><strong>Glosa:</strong> +10 pontos ao clicar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-negative rounded-full"></div>
                    <span><strong>Papelada:</strong> +10 pontos ao clicar</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-medical-positive">✅ Proteja os Heróis:</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-positive rounded-full"></div>
                    <span><strong>Paciente:</strong> NÃO clique (-20 pontos)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-positive rounded-full"></div>
                    <span><strong>Atendimento:</strong> NÃO clique (-20 pontos)</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <h4 className="font-medium">⚠️ Atenção:</h4>
              <p className="text-sm text-muted-foreground">
                Se um vilão (Glosa ou Papelada) chegar ao lado do médico, você perde <strong>5 pontos</strong>.
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Você tem <strong>60 segundos</strong> para fazer a maior pontuação possível!
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <GameButton 
              variant="medical" 
              size="xl" 
              onClick={onStart}
              className="text-lg font-semibold"
            >
              🎮 Começar o Jogo
            </GameButton>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};