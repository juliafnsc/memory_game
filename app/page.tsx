import MemoryGame from "@/components/memory-game"


export default function Home() {
  return (
    <main className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl text-center">
        <MemoryGame />
      </div>
    </main>
  )
}
