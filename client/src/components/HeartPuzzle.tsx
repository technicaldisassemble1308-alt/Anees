import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shuffle } from 'lucide-react';
import puzzleImage from '@assets/generated_images/Heart_puzzle_pieces_together_3752cbf5.png';

interface PuzzlePiece {
  id: number;
  content: string;
  isPlaced: boolean;
  correctPosition: number;
}

// TODO: Customize with your personal proposal message
const puzzlePieces: PuzzlePiece[] = [
  { id: 1, content: "My dearest love,", isPlaced: false, correctPosition: 1 },
  { id: 2, content: "you are my", isPlaced: false, correctPosition: 2 },
  { id: 3, content: "heart, my soul,", isPlaced: false, correctPosition: 3 },
  { id: 4, content: "my everything.", isPlaced: false, correctPosition: 4 },
  { id: 5, content: "Will you", isPlaced: false, correctPosition: 5 },
  { id: 6, content: "marry me?", isPlaced: false, correctPosition: 6 }
];

export default function HeartPuzzle() {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Shuffle the pieces initially
    shufflePieces();
  }, []);

  useEffect(() => {
    // Check if puzzle is complete
    const complete = pieces.every(piece => piece.isPlaced);
    if (complete && pieces.length > 0) {
      setIsComplete(true);
      setTimeout(() => setShowMessage(true), 1000);
    }
  }, [pieces]);

  const shufflePieces = () => {
    const shuffled = [...puzzlePieces]
      .sort(() => Math.random() - 0.5)
      .map(piece => ({ ...piece, isPlaced: false }));
    setPieces(shuffled);
    setIsComplete(false);
    setShowMessage(false);
  };

  const handlePieceClick = (pieceId: number) => {
    setPieces(prev => 
      prev.map(piece => 
        piece.id === pieceId 
          ? { ...piece, isPlaced: !piece.isPlaced }
          : piece
      )
    );
  };

  const placedPieces = pieces
    .filter(piece => piece.isPlaced)
    .sort((a, b) => a.correctPosition - b.correctPosition);

  const availablePieces = pieces.filter(piece => !piece.isPlaced);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="puzzle-title">
            Complete Our Love
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Piece together the words that express what's in my heart
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Puzzle Assembly Area */}
          <div className="order-2 md:order-1">
            <Card className="min-h-80 relative overflow-hidden">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <h3 className="font-serif text-xl font-semibold mb-2" data-testid="message-title">
                    My Message to You
                  </h3>
                  <Button
                    onClick={shufflePieces}
                    variant="outline"
                    size="sm"
                    className="hover-elevate"
                    data-testid="button-shuffle"
                  >
                    <Shuffle className="w-4 h-4 mr-2" />
                    Start Over
                  </Button>
                </div>

                {/* Message Display Area */}
                <div className="min-h-32 p-4 bg-muted/30 rounded-md mb-4">
                  {placedPieces.length === 0 ? (
                    <p className="text-center text-muted-foreground italic">
                      Click the puzzle pieces below to reveal my message...
                    </p>
                  ) : (
                    <motion.div 
                      className="font-script text-lg text-primary leading-relaxed"
                      data-testid="assembled-message"
                    >
                      {placedPieces.map((piece, index) => (
                        <motion.span
                          key={piece.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          className="inline-block mr-2"
                        >
                          {piece.content}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </div>

                {/* Completion Animation */}
                <AnimatePresence>
                  {isComplete && showMessage && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="text-6xl mb-4"
                      >
                        💍
                      </motion.div>
                      <p className="font-serif text-xl text-primary font-semibold" data-testid="completion-message">
                        You completed it! Just like how you complete me! ❤️
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>

          {/* Puzzle Pieces */}
          <div className="order-1 md:order-2">
            <div className="text-center mb-6">
              <img 
                src={puzzleImage} 
                alt="Heart puzzle pieces" 
                className="w-48 h-48 mx-auto object-contain opacity-20"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {availablePieces.map((piece) => (
                <motion.button
                  key={piece.id}
                  onClick={() => handlePieceClick(piece.id)}
                  className="p-3 bg-card border-2 border-card-border rounded-md text-sm font-medium text-foreground hover-elevate active-elevate-2 transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid={`puzzle-piece-${piece.id}`}
                >
                  {piece.content}
                </motion.button>
              ))}
            </div>

            {availablePieces.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-muted-foreground italic"
                data-testid="all-pieces-placed"
              >
                All pieces placed! ✨
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}