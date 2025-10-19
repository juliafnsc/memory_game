"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const Img = (props: any) => {
  return <img {...props} />
} 

const healthIcons = [
  {
    id: 1,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jogo-da-Mem%C3%B3riaRecrutamento-L4xYRfIByPuYVjgcwKNgfuw3uXz0dB.png",
    name: "Recrutamento",
  },
  {
    id: 2,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jogo-da-Mem%C3%B3riaFacilities-CM8wozNmvqHtEYC96w9aTnvcyJvs9k.png",
    name: "Facilities",
  },
  {
    id: 3,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jogo-da-Mem%C3%B3riaExecutive-Search-BVQfrYtALGUknfdmLytpKJFp2GPXQs.png",
    name: "Executive Search",
  },
  {
    id: 4,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jogo-da-Mem%C3%B3riaFopag-UIoU7UOvMyQrqP0PuMQf6vugUkDyZw.png",
    name: "FOPAG",
  },
  {
    id: 5,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jogo-da-Mem%C3%B3riaBenef%C3%ADcios-99Mb9oBQVN8yJGzfC5kENvNk3APmvT.png",
    name: "Benefícios",
  },
  {
    id: 6,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jogo-da-Mem%C3%B3riaTempor%C3%A1rios-ir3lCCGfgBEQEdiQBlehKYL7nycOl6.png",
    name: "Trabalho Temporário",
  },
]

interface GameCard {
  id: string
  iconId: number
  image: string
  name: string
  isFlipped: boolean
  isMatched: boolean
}

export default function MemoryGame() {
  const [cards, setCards] = useState<GameCard[]>([])
  const [flippedCards, setFlippedCards] = useState<string[]>([])
  const [matchedPairs, setMatchedPairs] = useState(0)
  const [moves, setMoves] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [showCongratulations, setShowCongratulations] = useState(false)

  // Inicializar o jogo
  const initializeGame = () => {
    const gameCards: GameCard[] = []

    // Criar dois cartões para cada imagem
    healthIcons.forEach((item) => {
      gameCards.push({
        id: `${item.id}-1`,
        iconId: item.id,
        image: item.image,
        name: item.name,
        isFlipped: false,
        isMatched: false,
      })
      gameCards.push({
        id: `${item.id}-2`,
        iconId: item.id,
        image: item.image,
        name: item.name,
        isFlipped: false,
        isMatched: false,
      })
    })

    // Embaralhar os cartões
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5)
    setCards(shuffledCards)
    setFlippedCards([])
    setMatchedPairs(0)
    setMoves(0)
    setGameStarted(true)
    setGameWon(false)
    setShowCongratulations(false)
  }

  // Virar um cartão
  const flipCard = (cardId: string) => {
    if (flippedCards.length === 2) return
    if (flippedCards.includes(cardId)) return

    const card = cards.find((c) => c.id === cardId)
    if (card?.isMatched) return

    setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c)))
    setFlippedCards((prev) => [...prev, cardId])
  }

  // Reiniciar o jogo
  const restartGame = () => {
    initializeGame()
  }

  // Verificar se há match quando dois cartões estão virados
  useEffect(() => {
    if (flippedCards.length === 2) {
      setMoves((prev) => prev + 1)

      const [firstId, secondId] = flippedCards
      const firstCard = cards.find((c) => c.id === firstId)
      const secondCard = cards.find((c) => c.id === secondId)

      if (firstCard && secondCard && firstCard.iconId === secondCard.iconId) {
        // Match encontrado!
        setTimeout(() => {
          setCards((prev) => prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c)))
          setMatchedPairs((prev) => prev + 1)
          setFlippedCards([])
        }, 1000)
      } else {
        // Não há match, virar os cartões de volta
        setTimeout(() => {
          setCards((prev) => prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c)))
          setFlippedCards([])
        }, 1000)
      }
    }
  }, [flippedCards, cards])

  // Verificar se o jogo foi ganho
  useEffect(() => {
    if (matchedPairs === healthIcons.length && gameStarted) {
      setGameWon(true)
      setTimeout(() => {
        setShowCongratulations(true)
      }, 1000)
    }
  }, [matchedPairs, gameStarted])

  if (showCongratulations) {
    return (
       <div className="min-h-screen bg-gradient-to-br from-[#435cc8] via-[#f1f2f7] to-[#d5d9df] flex items-center justify-center p-6">
       <div className="text-center max-w-2xl mx-auto">
          <div className="mb-10 animate-gentle-float">
            <div className="p-6 bg-white/90 rounded-3xl shadow-2xl border border-[#435cc8]/40 backdrop-blur-sm">
             <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z1lmUYlPneGFCbt8GLDSKqpJYDitte.png"
              alt="Grupo Make Logo"
              width={800}
              height={100}
              className="mx-auto rounded-2xl"
            />
          </div>
        </div>

          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-6xl font-black mb-4 drop-shadow-lg" style={{ color: "#011c48" }}>PARABÉNS!</h1>           
            <div className="text-4xl mb-6">🏅🏅🏅🏅🏅</div>            
              <p className="text-2xl font-medium leading-relaxed max-w-2x5 mx-auto bg-white p-6 rounded-2xl shadow-lg" style={{ color: "#011c48" }}>
              O Grupo Make agradece a sua presença e deseja que aproveite ao máximo o evento!
            </p>
            
          </div>

          <div
            className="bg-white p-8 rounded-3xl shadow-xl max-w-lg mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="mb-6">
             <Badge className="text-xl px-6 py-3 bg-blue-100 text-blue-800  font-bold rounded-xl">
             Você completou {moves} jogadas!
            </Badge>
            </div>

            <div className="space-y-4">
              <Button
                onClick={restartGame}
                className="w-full py-4 text-xl font-bold rounded-2xl bg-gradient-to-r from-[#435cc8] to-[#011c48] hover:from-[#011c48] hover:to-[#435cc8] text-white shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Jogar Novamente
              </Button>

              <Button
                onClick={() => setShowCongratulations(false)}
                variant="outline"
                className="w-full py-4 text-xl font-bold rounded-2xl bg-gradient-to-r from-[#435cc8] to-[#011c48] hover:from-[#011c48] hover:to-[#435cc8] text-white shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Ver Resultado
              </Button>
            </div>
          </div>
        </div>
      </div>  
      
    )
  }

if (!gameStarted) {



  return (
    <div className="min-h-screen bg-gradient-to-br from-[#435cc8] via-[#f1f2f7] to-[#d5d9df] flex items-center justify-center p-6">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-10 animate-gentle-float">
          <div className="p-6 bg-white/90 rounded-3xl shadow-2xl border border-[#435cc8]/40 backdrop-blur-sm">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z1lmUYlPneGFCbt8GLDSKqpJYDitte.png"
              alt="Grupo Make Logo"
              width={800}
              height={100}
              className="mx-auto rounded-2xl"
            />
          </div>
        </div>

      



        <div className="mb-10">
          <h1 className="text-6xl font-black text-[#011c48] mb-3 drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
            Jogo da Memória
          </h1>
          <p className="text-3xl font-extrabold text-[#d50036] tracking-wide drop-shadow-[0_3px_5px_rgba(0,0,0,0.25)]">
            XVIII CONPARH
          </p>
        </div>
        
        <div className="bg-white/95 p-10 rounded-3xl shadow-2xl border border-[#d9cbca]/60 backdrop-blur-sm">
          <h2 className="text-4xl font-black text-[#435cc8] mb-8 drop-shadow-md">
            Como Jogar
          </h2>
          <div className="text-left space-y-4 mb-10 text-[#011c48]">
            {[
              "Clique nos cartões para virá-los",
              "Encontre os pares iguais",
              "Complete todos os pares para ganhar",
              "Tente fazer isso com o menor número de jogadas!"
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center space-x-4 p-4 rounded-2xl bg-[#435cc8]/10 hover:bg-[#435cc8]/20 transition-all duration-300 shadow-sm"
              >
                <div className="w-3 h-3 bg-[#d50036] rounded-full shadow-sm"></div>
                <p className="text-lg font-semibold tracking-wide text-[#011c48]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* BOTÃO */}
          <Button
            onClick={initializeGame}
            className="w-full py-4 text-xl font-bold rounded-2xl bg-gradient-to-r from-[#435cc8] to-[#011c48] hover:from-[#011c48] hover:to-[#435cc8] text-white shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            🎮 Começar Jogo
          </Button>
        </div>
      </div>
    </div>
  )
}


  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4d61bb] via-[#f1f2f7] to-[#d5d9df] flex items-center justify-center p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="text-center mb-6">
          <div className="mb-4 inline-block animate-gentle-float">
            <div className="p-4 bg-white rounded-2xl shadow-lg border border-blue-100">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z1lmUYlPneGFCbt8GLDSKqpJYDitte.png" 
                alt="Grupo Make Logo"
                width={500}
                height={200}
                className="mx-auto rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 flex-wrap mb-6">
          <Badge className="py-4 text-xl font-bold rounded-2xl bg-gradient-to-r from-[#435cc8] to-[#011c48] hover:from-[#011c48] hover:to-[#435cc8] text-white shadow-xl hover:shadow-2xl transition-all duration-300">
            Jogadas: {moves}
          </Badge>
          <Badge className="py-4 text-xl font-bold rounded-2xl bg-gradient-to-r from-[#435cc8] to-[#011c48] hover:from-[#011c48] hover:to-[#435cc8] text-white shadow-xl hover:shadow-2xl transition-all duration-300">
            Pares: {matchedPairs}/{healthIcons.length}
          </Badge>
        </div>

        <div className="grid grid-cols-4 gap-4 max-w-3xl mx-auto">
          {cards.map((card, index) => (
            <Card
              key={card.id}
              className={`
                aspect-square flex items-center justify-center cursor-pointer
                transition-all duration-300 border-4 rounded-2xl card-hover-effect
                animate-fade-in-up overflow-hidden p-0
                ${
                  card.isFlipped || card.isMatched
                    ? "bg-white border-blue-400 shadow-xl animate-card-flip"
                    : "bg-gradient-to-br from-blue-100 to-cyan-100 border-blue-300 hover:border-blue-500 hover:shadow-lg"
                }
                ${card.isMatched ? "opacity-90 animate-celebration" : ""}
              `}
              style={{
                animationDelay: `${index * 0.05}s`,
              }}
              onClick={() => flipCard(card.id)}
            >
              {card.isFlipped || card.isMatched ? (
                <div className="w-full h-full relative rounded-xl overflow-hidden">
                  <Image src={card.image || "/placeholder.svg"} alt={card.name} fill className="object-cover" />
                </div>
              ) : (
                <div className="text-4xl text-blue-300">❓</div>
              )}
            </Card>
          ))}
        </div>

        {gameWon && !showCongratulations && (
          <div className="text-center bg-white p-8 rounded-3xl shadow-xl max-w-2xl mx-auto animate-celebration">
            <h2 className="text-4xl font-black mb-4 drop-shadow-lg" style={{ color: "#011c48" }}>Jogo Completo!</h2>
            <div className="text-3xl mb-4">🎯</div>
            <p className="text-xl text-gray-800 mb-6 font-medium">Você completou o jogo em {moves} jogadas!</p>
          </div>
        )}

        {!gameWon && (
          <div className="text-center">
           <Button
            onClick={() => setShowCongratulations(false)}
            variant="outline"
            className="w-full py-4 text-xl font-bold rounded-2xl border-2 border-[#011c48] text-[#011c48] hover:bg-[#011c48] hover:text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >Ver Resultado
          </Button>

          </div>
        )}
      </div>
    </div>
  )
}
